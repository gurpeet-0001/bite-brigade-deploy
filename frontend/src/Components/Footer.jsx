import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className=" text-gray-100 py-3 bg-black">
      <div className="container mx-auto px-3 flex flex-col md:flex-row justify-center items-center">
        <div className="text-sm">
          © {new Date().getFullYear()} MyWebsite. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
