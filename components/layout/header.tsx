import { Nav } from "./nav";
import { MobileNav } from "./mobile-nav";
import { AuthButtons } from "./auth-buttons";
import { Logo } from "../shared/logo";

export function Header() {
  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-transparent ">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-10">
            <Logo />
            <Nav />
          </div>
          <div className="flex items-center gap-2">
            <AuthButtons variant="header" />
            <div className="md:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
