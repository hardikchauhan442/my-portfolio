import React from "react";
import { Button, Typography, Space } from "antd";
import { MailOutlined, WhatsAppOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function Contact() {
  // Replace with your WhatsApp number (country code + number)
  const whatsappNumber = "918141338098"; // +91 8141338098
  const whatsappMessage = encodeURIComponent("Hello Hardik, I’d like to connect with you!");

  return (
    <div className="max-w-md mx-auto py-20 px-6 text-center">
      <Title level={2} className="text-indigo-600 mb-6">
        Contact Me
      </Title>

      <Paragraph className="text-slate-600 mb-10">
        I’d love to hear from you! Choose your preferred way to connect:
      </Paragraph>

      <Space direction="vertical" size="large" className="w-full">
        {/* WhatsApp Button */}
        <Button
          type="default"
          size="large"
          icon={<WhatsAppOutlined />}
          className="bg-green-500 text-white hover:bg-green-600 border-none w-full"
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message on WhatsApp
        </Button>

        {/* Email Button */}
        <Button
          type="default"
          size="large"
          icon={<MailOutlined />}
          className="bg-indigo-500 text-white hover:bg-indigo-600 border-none w-full"
          href="mailto:hardikchauhan442@gmail.com"
        >
          Send Email
        </Button>
      </Space>
    </div>
  );
}
