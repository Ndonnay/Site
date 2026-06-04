import Hero from "@/components/Hero";

export default function Outils() {
  return (
    <div>
      <Hero
        eyebrow="Ressources"
        title="Ressources utiles"
        subtitle="Documents et outils à votre disposition"
        variant="peach"
      />
      <div className="max-w-[860px] mx-auto px-6 pb-20 mt-10">
        <div className="mb-8">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Outils en attente</h2>
          <div className="bg-[#FFF8E6] border-[1.5px] border-dashed border-[#E0B030] rounded-rs px-4 py-3 my-4 text-[0.88rem] text-[#8A6000] font-medium before:content-['⚠_']">
            En attente du contenu promis par l&apos;utilisateur (fichier Word).
          </div>
        </div>
      </div>
    </div>
  );
}
