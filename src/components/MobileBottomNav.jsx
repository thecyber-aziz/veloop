import {
  Home,
  Wallet,
  Gift,
  Users,
  Repeat2,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  {
    path: "/",
    label: "Home",
    icon: Home,
  },
  {
    path: "/wallet",
    label: "Wallet",
    icon: Wallet,
  },
  {
    path: "/rewards",
    label: "Rewards",
    icon: Gift,
  },
  {
    path: "/swap",
    label: "Swap",
    icon: Repeat2,
  },
  {
    path: "/profile",
    label: "Profile",
    icon: Users,
  },
];

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-[100] w-[calc(100%-24px)] max-w-md -translate-x-1/2 md:hidden">
      <div
        className="
          relative flex items-center justify-around
          rounded-[24px]
          border border-white/[0.10]
          bg-[#181a2b]/90
          px-2 py-2
          shadow-[0_12px_40px_rgba(0,0,0,0.45)]
          backdrop-blur-2xl
        "
      >
        {/* Top highlight */}
        <div
          className="
            pointer-events-none absolute inset-x-8 top-0 h-px
            bg-gradient-to-r
            from-transparent
            via-[#dfbb65]/40
            to-transparent
          "
        />

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className="group relative flex min-w-[62px] flex-col items-center justify-center rounded-[18px] px-2 py-2"
            >
              {({ isActive }) => (
                <>
                  {/* Active background */}
                  {isActive && (
                    <span
                      className="
                        absolute inset-1
                        rounded-[16px]
                        bg-[#dfbb65]/10
                        shadow-[0_0_22px_rgba(223,187,101,0.12)]
                      "
                    />
                  )}

                  {/* Icon */}
                  <span
                    className={`
                      relative z-10
                      grid h-8 w-8 place-items-center
                      rounded-xl
                      transition-all duration-300
                      ${
                        isActive
                          ? "bg-[#dfbb65]/15 text-[#dfbb65]"
                          : "text-[#8f94a8] group-hover:bg-white/[0.05] group-hover:text-white"
                      }
                    `}
                  >
                    <Icon
                      size={19}
                      strokeWidth={isActive ? 2.4 : 1.8}
                    />
                  </span>

                  {/* Label */}
                  <span
                    className={`
                      relative z-10 mt-0.5
                      text-[9px]
                      font-semibold
                      tracking-wide
                      transition-colors
                      ${
                        isActive
                          ? "text-[#dfbb65]"
                          : "text-[#8f94a8] group-hover:text-white"
                      }
                    `}
                  >
                    {item.label}
                  </span>

                  {/* Active dot */}
                  {isActive && (
                    <span
                      className="
                        absolute bottom-0.5
                        h-1 w-1
                        rounded-full
                        bg-[#dfbb65]
                        shadow-[0_0_8px_#dfbb65]
                      "
                    />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}