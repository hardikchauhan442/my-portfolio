import React from "react";
import { Typography } from "antd";
const { Text } = Typography;

const Footer = () => {
  return (
    <footer className="bg-slate-100 py-6 mt-10 text-center">
      <Text type="secondary">
        © {new Date().getFullYear()} Hardik Chauhan · Built with ❤️ using React + Tailwind + Ant Design
      </Text>
    </footer>
  );
};

export default Footer;
