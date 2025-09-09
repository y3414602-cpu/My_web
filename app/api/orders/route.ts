import { type NextRequest, NextResponse } from "next/server"
import type { Order } from "@/lib/order"

export async function POST(request: NextRequest) {
  try {
    const orderData: Order = await request.json()

    // Here you would typically save the order to a database
    // For now, we'll just send the email

    // Prepare email content
    const emailContent = {
      to: "y3414602@gmail.com",
      subject: `New Order: ${orderData.id}`,
      orderData,
    }

    // Send email (using a simple fetch to a mock email service)
    // In a real application, you would use a service like Resend, SendGrid, or Nodemailer
    const emailResponse = await sendOrderEmail(emailContent)

    if (!emailResponse.success) {
      throw new Error("Failed to send order email")
    }

    return NextResponse.json({
      success: true,
      orderId: orderData.id,
      message: "Order processed successfully",
    })
  } catch (error) {
    console.error("Order processing error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process order",
      },
      { status: 500 },
    )
  }
}

// Mock email sending function
// In a real application, replace this with actual email service integration
async function sendOrderEmail(emailContent: any) {
  try {
    // Simulate email sending
    console.log("Sending order email to:", emailContent.to)
    console.log("Order details:", emailContent.orderData)

    // Format order details for email
    const orderDetails = formatOrderForEmail(emailContent.orderData)
    console.log("Formatted email content:", orderDetails)

    // In a real implementation, you would use:
    // - Resend: https://resend.com/
    // - SendGrid: https://sendgrid.com/
    // - Nodemailer with SMTP
    // - Or any other email service

    return { success: true }
  } catch (error) {
    console.error("Email sending error:", error)
    return { success: false, error }
  }
}

function formatOrderForEmail(order: Order) {
  const itemsList = order.items
    .map(
      (item) =>
        `- ${item.product.name} (${item.selectedSize ? `Size: ${item.selectedSize}, ` : ""}${
          item.selectedColor ? `Color: ${item.selectedColor}, ` : ""
        }Qty: ${item.quantity}) - $${(item.product.price * item.quantity).toFixed(2)}`,
    )
    .join("\n")

  return `
New Order Received: ${order.id}

Customer Information:
- Name: ${order.customerInfo.name}
- Email: ${order.customerInfo.email}
- Phone: ${order.customerInfo.phone}

Shipping Address:
${order.customerInfo.address.street}
${order.customerInfo.address.city}, ${order.customerInfo.address.state} ${order.customerInfo.address.zipCode}
${order.customerInfo.address.country}

Order Items:
${itemsList}

Order Summary:
- Subtotal: $${order.subtotal.toFixed(2)}
- Tax: $${order.tax.toFixed(2)}
- Shipping: $${order.shipping.toFixed(2)}
- Total: $${order.total.toFixed(2)}

Order Date: ${new Date(order.createdAt).toLocaleString()}
`
}
