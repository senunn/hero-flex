import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/react";
import NavLogo from "./navlogo";
import { navBarItems } from "./navitems";
import React from "react";
import { GoArrowRight } from "react-icons/go";

const NavBar = () => {
  
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  
  return (
      <Navbar maxWidth="full" classNames={{wrapper: "px-0"}} className="py-5 max-sm:px-8 max-md:px-16 max-lg:px-32 px-32" onMenuOpenChange={setIsMenuOpen}>
        <NavbarBrand className="hidden sm:block">  
          <NavLogo />
        </NavbarBrand>
        <NavbarContent className="sm:hidden">
           <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        </NavbarContent>
        <NavbarContent className="lg:gap-8 max-[1100px]:hidden" justify="center">
          {navBarItems.map((item) => (
            <NavbarItem>
              <Link color="foreground" href={item.route} className="text-md">
                {item.label}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>
        <NavbarContent justify="end">
          <NavbarItem >
            <Button
              as={Link}
              href="#"
              variant="flat"
              className="bg-black text-white"
              radius="full"
              endContent={<GoArrowRight />}
            >
              Contact Us
            </Button>
          </NavbarItem>
        </NavbarContent>
          <NavbarMenu>
            {navBarItems.map((item,index) => (
              <NavbarMenuItem key={`${item}-${index}`}>
                <Link
                className="w-full"
                href={item.route}
                size="lg"
                >
                {item.label}
                </Link>
              </NavbarMenuItem>
            ))}
          </NavbarMenu>
      </Navbar>
  );
};

export default NavBar;
