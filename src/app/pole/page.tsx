import Hero from "@/components/Hero";

export default function Pole() {
  return (
    <div>
      <Hero
        eyebrow="Notre pôle"
        title="Qui sommes-nous ?"
        subtitle="Équipe et organisation du PARC"
      />
      <div className="max-w-[860px] mx-auto px-6 pb-20 mt-10">
        <div className="mb-8">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Qui sommes-nous ?</h2>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            L&apos;équipe du PARC réunit des professionnels expérimentés dans l&apos;accompagnement des enfants à besoins spécifiques, tout en apportant un soutien aux équipes éducatives. Les agents du pôle s&apos;appuient également sur les compétences pédagogiques et les capacités de gestion de classe des enseignants, essentielles à la qualité de l&apos;accompagnement proposé.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Présentation générale</h2>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Le PARC est placé sous la direction de François Pochet, directeur de l&apos;école spécialisée Les Forges, notre école siège.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            La gestion de l&apos;équipe est attribuée à deux coordonnatrices : Sybille Lupcin et Nancy Géneret.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Les missions collectives et les missions individuelles sont assurées par vingt-six agents.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            L&apos;équipe pluridisciplinaire recense les professions suivantes :
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="bg-grey-light rounded-rs p-4">
              <div className="font-semibold text-teal-dark text-[0.82rem] uppercase tracking-[0.06em] mb-2.5">Pédagogique</div>
              <div className="flex flex-wrap gap-1">
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Instituteur·rice maternelle</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Instituteur·rice primaire</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Régent·e</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Orthopédagogue</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Technopédagogue</span>
              </div>
            </div>
            <div className="bg-grey-light rounded-rs p-4">
              <div className="font-semibold text-teal-dark text-[0.82rem] uppercase tracking-[0.06em] mb-2.5">Paramédical</div>
              <div className="flex flex-wrap gap-1">
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Ergothérapeute</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Logopède</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Neuropsychologue</span>
                <span className="inline-block bg-white border border-grey rounded-full px-2.5 py-1 text-[0.8rem] text-text-soft">Psychologue</span>
              </div>
            </div>
          </div>
        </div>

        <div id="ecoles" className="mb-8 pt-8">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Nos écoles</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-5">
            <div className="bg-white border border-grey rounded-rs p-5 text-center">
              <div className="text-[2rem] mb-2">🏠</div>
              <div className="font-fraunces text-[2.2rem] font-bold text-navy">1</div>
              <div className="font-semibold text-[0.85rem] text-teal-dark mt-1">École siège</div>
              <div className="text-[0.75rem] text-text-soft mt-0.5">École spécialisée</div>
            </div>
            <div className="bg-white border border-grey rounded-rs p-5 text-center">
              <div className="text-[2rem] mb-2">🤝</div>
              <div className="font-fraunces text-[2.2rem] font-bold text-navy">1</div>
              <div className="font-semibold text-[0.85rem] text-teal-dark mt-1">École partenaire</div>
              <div className="text-[0.75rem] text-text-soft mt-0.5">École spécialisée</div>
            </div>
            <div className="bg-white border border-grey rounded-rs p-5 text-center">
              <div className="text-[2rem] mb-2">📍</div>
              <div className="font-fraunces text-[2.2rem] font-bold text-navy">126</div>
              <div className="font-semibold text-[0.85rem] text-teal-dark mt-1">Écoles coopérantes</div>
              <div className="text-[0.75rem] text-text-soft mt-0.5">Implantations</div>
            </div>
          </div>

          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Le PARC est placé sous la responsabilité du pouvoir organisateur de l&apos;école d&apos;enseignement spécialisé désignée comme école siège, à savoir l&apos;école secondaire communale spécialisée « Les Forges ». L&apos;école siège d&apos;un pôle territorial est nécessairement une école d&apos;enseignement spécialisé.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            L&apos;école siège, Les Forges, collabore avec une école d&apos;enseignement spécialisé, à savoir L&apos;Envol située à Ciney. Cette dernière est considérée comme étant une « antenne » du PARC et en est sa seule école partenaire.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Le PARC collabore avec cent-vingt-six implantations dans la province de Namur réparties dans vingt pouvoirs organisateurs différents. Ces écoles sont considérées comme nos écoles coopérantes et sont les établissements dans lesquels nous intervenons. Chaque école d&apos;enseignement ordinaire doit nécessairement coopérer avec un pôle territorial de son choix situé dans la même zone d&apos;enseignement.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Le PARC intervient dans vingt-et-une communes de la province de Namur.
          </p>
        </div>
      </div>
    </div>
  );
}
