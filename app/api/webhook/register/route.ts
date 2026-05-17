import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import amqp from "amqplib";

export async function POST(req: Request) {
  // Safe Fallback check layout parameters keys setup verification 
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
  if (!WEBHOOK_SECRET) {
    console.error("CRITICAL ERROR: WEBHOOK_SECRET is completely missing inside environment config files.");
    return new Response("Missing configuration elements", { status: 500 });
  }

  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error occurred -- missing svix parameters headers", { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error verifying webhook payload signature token mismatch:", err);
    return new Response("Verification failed", { status: 400 });
  }

  // EDA CLOUD PIPELINE STREAM RUNNER GENERATOR
  try {
    const amqpUrl = process.env.RABBITMQ_URL;
    if (!amqpUrl) {
      console.error("RABBITMQ_URL link connection target is missing inside .env.local file");
      return new Response("Broker setup parameters error", { status: 500 });
    }

    const connection = await amqp.connect(amqpUrl);
    const channel = await connection.createChannel();
    const queueName = "clerk_user_events";

    await channel.assertQueue(queueName, { durable: true });

    const eventMessage = {
      id: evt.data.id,
      type: evt.type,
      timestamp: new Date().toISOString(),
      data: evt.data,
    };

    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(eventMessage)), {
      persistent: true,
    });

    console.log(`[EDA Publisher] Successfully queued data pipeline log: ${evt.type}`);
    
    await channel.close();
    await connection.close();

  } catch (rabbitmqError) {
    console.error("Failed to forward network metrics stream to CloudAMQP Broker:", rabbitmqError);
    // Returning 202 instead of 500 to allow graceful async processing failures
    return new Response("Message Broker Degraded status parameters", { status: 202 });
  }

  return new Response("Webhook logged and queued successfully", { status: 200 });
}
