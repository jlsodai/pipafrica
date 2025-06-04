import {
  Logo01,
  Logo02,
  Logo03,
  Logo04,
  Logo05,
  Logo06,
  Logo07,
  Logo08,
} from "@/components/logos/logos";
import Marquee from "@/components/ui/marquee";

const LogoMarquee = () => {
  return (
    <div className="hidden md:flex items-center justify-center px-6">
      <div className="overflow-hidden relative">
          <p className="text-center text-xl font-medium mb-4 text-muted-foreground">
        Trusted by Africa's leading real estate companies
        </p>

        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent  z-10"></div>

        <div className="mt-8 flex items-center justify-center gap-x-14 gap-y-10 max-w-screen-lg">
          <Marquee pauseOnHover className="[--duration:20s] [&_svg]:mr-10">
            <Logo01 />
            <Logo02 />
            <Logo03 />
            <Logo04 />
            <Logo05 />
            <Logo06 />
            <Logo07 />
            <Logo08 />
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default LogoMarquee;
