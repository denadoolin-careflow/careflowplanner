import { Link } from "react-router-dom";
import { PetalLogo } from "./Brand";
import { EmailSignup } from "./EmailSignup";

const linkCls = "text-muted-foreground hover:text-studio-rose";
export function Footer() {
  return (
    <footer className="container-site mt-24 pb-10">
      <div className="glass !rounded-[28px] p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr_1.4fr]">
          <div>
            <PetalLogo className="size-24" />
            <p className="mt-4 font-display text-2xl text-studio-plum">CareFlow Studio</p>
            <p className="text-sm font-bold text-muted-foreground">Plan · Grow · Care · Let go</p>
            <p className="mt-3 font-display italic text-studio-plum">You're allowed to be cared for too.</p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <p className="eyebrow mb-3">Explore</p>
              <ul className="space-y-2 text-[15px]">
                <li><Link className={linkCls} to="/philosophy">Our philosophy</Link></li>
                <li><Link className={linkCls} to="/philosophy/care-petals">The Care Petals</Link></li>
                <li><Link className={linkCls} to="/app">The app</Link></li>
                <li><Link className={linkCls} to="/corner">Care Corner</Link></li>
                <li><Link className={linkCls} to="/moonscape">Moonscape Monthly</Link></li>
                <li><Link className={linkCls} to="/circle">CareFlow Circle</Link></li>
                <li><Link className={linkCls} to="/auth">Member sign in</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3">Shop</p>
              <ul className="space-y-2 text-[15px]">
                <li><Link className={linkCls} to="/shop">Planners</Link></li>
                <li><Link className={linkCls} to="/shop">Guides & printables</Link></li>
                <li><Link className={linkCls} to="/shop">Tarot</Link></li>
                <li><Link className={linkCls} to="/circle">Free starter kit</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3">Help</p>
              <ul className="space-y-2 text-[15px]">
                <li><Link className={linkCls} to="/help">FAQ</Link></li>
                <li><Link className={linkCls} to="/help#contact">Contact us</Link></li>
                <li><Link className={linkCls} to="/community-guidelines">Community guidelines</Link></li>
                <li><Link className={linkCls} to="/privacy">Privacy</Link></li>
                <li><Link className={linkCls} to="/terms">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div>
            <p className="font-display text-xl text-studio-plum">A letter for each new moon.</p>
            <p className="mt-1 text-[15px] text-muted-foreground">The moonscape, three gentle prompts and first word on new planners.</p>
            <EmailSignup list="circle" buttonLabel="Join the Circle" className="mt-4" compact />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t pt-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 CareFlow Studio. Made with care at a kitchen table.</p>
          <p className="flex gap-4"><a className={linkCls} href="https://instagram.com/careflowstudio" target="_blank" rel="noreferrer">Instagram</a><a className={linkCls} href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a></p>
        </div>
      </div>
    </footer>
  );
}
