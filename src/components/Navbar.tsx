"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-navy sticky top-0 z-50 h-nav shadow-nav">
      <div className="flex items-stretch h-full max-w-[1300px] mx-auto px-5">
        <Link href="/" className="flex items-center gap-3 pr-6 border-r border-white/10 shrink-0 cursor-pointer">
          {/* Logo placeholder, using the base64 from the original HTML */}
          <div className="text-white font-fraunces font-bold text-xl">PARC</div>
          <span className="text-[0.68rem] text-white/45 leading-[1.3] max-w-[140px]">
            Pôle Aménagements<br />Raisonnables Condrusien
          </span>
        </Link>
        <nav className="flex items-stretch flex-1 overflow-visible">
          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('accueil')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <Link href="/" className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${isActive('/') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Accueil
            </Link>
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('pole')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <button className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${pathname.startsWith('/pole') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Notre pôle <span className="text-[0.58rem] opacity-55 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100">▾</span>
            </button>
            {activeDropdown === 'pole' && (
              <div className="absolute top-[64px] min-w-[230px] bg-white rounded-b-rs shadow-dropdown border-t-[3px] border-teal py-1.5 z-[2000] animate-in fade-in slide-in-from-top-1 duration-150">
                <Link href="/pole" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  👥 Qui sommes-nous ?
                </Link>
                <Link href="/pole#ecoles" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🏫 Nos écoles
                </Link>
              </div>
            )}
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('missions')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <button className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${pathname.startsWith('/missions') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Nos missions <span className="text-[0.58rem] opacity-55 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100">▾</span>
            </button>
            {activeDropdown === 'missions' && (
              <div className="absolute top-[64px] min-w-[230px] bg-white rounded-b-rs shadow-dropdown border-t-[3px] border-teal py-1.5 z-[2000] animate-in fade-in slide-in-from-top-1 duration-150">
                <Link href="/missions" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🏫 Missions collectives
                </Link>
                <Link href="/missions#ind" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🧒 Missions individuelles
                </Link>
              </div>
            )}
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('interventions')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <button className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${pathname.startsWith('/interventions') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Nos interventions <span className="text-[0.58rem] opacity-55 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100">▾</span>
            </button>
            {activeDropdown === 'interventions' && (
              <div className="absolute top-[64px] min-w-[230px] bg-white rounded-b-rs shadow-dropdown border-t-[3px] border-teal py-1.5 z-[2000] animate-in fade-in slide-in-from-top-1 duration-150">
                <Link href="/interventions#eleves" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🧒 Pour les élèves
                </Link>
                <Link href="/interventions#equipes" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  👩‍🏫 Pour les équipes
                </Link>
                <Link href="/interventions#materiel" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  📦 Prêt de matériel
                </Link>
                <div className="h-[1px] bg-grey my-1"></div>
                <Link href="/interventions#secondaire" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  📚 Secondaire
                </Link>
              </div>
            )}
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('reseaux')}
               onMouseLeave={() => setActiveDropdown(null)}>
             <Link href="/reseaux" className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${isActive('/reseaux') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Nos réseaux
            </Link>
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('contact')}
               onMouseLeave={() => setActiveDropdown(null)}>
             <Link href="/contact" className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${isActive('/contact') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Nous contacter
            </Link>
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('ressources')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <button className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${pathname.startsWith('/ressources') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Ressources <span className="text-[0.58rem] opacity-55 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100">▾</span>
            </button>
            {activeDropdown === 'ressources' && (
              <div className="absolute top-[64px] min-w-[230px] bg-white rounded-b-rs shadow-dropdown border-t-[3px] border-teal py-1.5 z-[2000] animate-in fade-in slide-in-from-top-1 duration-150">
                <Link href="/ressources" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  📄 Ressources utiles
                </Link>
                <Link href="/ressources#padlet" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🗂 Padlet
                </Link>
              </div>
            )}
          </div>

          <div className="relative flex items-stretch group"
               onMouseEnter={() => setActiveDropdown('newsletter')}
               onMouseLeave={() => setActiveDropdown(null)}>
            <button className={`px-4 flex items-center gap-[5px] font-source text-[0.82rem] font-medium transition-all duration-180 h-full border-b-[3px] ${pathname.startsWith('/newsletter') ? 'text-teal border-teal bg-teal/10' : 'text-white/70 border-transparent hover:text-white hover:bg-white/5'}`}>
              Newsletter <span className="text-[0.58rem] opacity-55 transition-transform duration-200 group-hover:rotate-180 group-hover:opacity-100">▾</span>
            </button>
            {activeDropdown === 'newsletter' && (
              <div className="absolute top-[64px] min-w-[230px] bg-white rounded-b-rs shadow-dropdown border-t-[3px] border-teal py-1.5 z-[2000] animate-in fade-in slide-in-from-top-1 duration-150">
                <Link href="/newsletter" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  📰 Newsletter mensuelle
                </Link>
                <Link href="/newsletter#ateliers" className="block px-[18px] py-[10px] text-[0.85rem] text-text-soft hover:bg-grey-light hover:text-teal-dark transition-colors duration-100">
                  🎓 Ateliers & inscriptions
                </Link>
              </div>
            )}
          </div>

        </nav>
      </div>
    </header>
  );
}
