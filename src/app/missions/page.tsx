import Hero from "@/components/Hero";

export default function Missions() {
  return (
    <div>
      <Hero
        eyebrow="Nos missions officielles"
        title="Nos missions"
        subtitle="Définies par le décret du 17 juin 2021"
      />
      <div className="max-w-[860px] mx-auto px-6 pb-20 mt-10">
        <div className="mb-8">
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Les missions des pôles territoriaux ont été définies par le décret du 17 juin 2021 et sont également inscrites au sein du Code de l&apos;enseignement fondamental et secondaire. Au nombre de huit, elles sont réparties en deux types :
          </p>
          <ul className="list-none m-0 p-0 mb-3.5">
            <li className="py-1.5 pl-5 relative leading-[1.65] text-text-soft before:content-['•'] before:absolute before:left-1.5 before:text-teal-mid before:font-bold">Les missions relatives à l&apos;accompagnement des écoles coopérantes (4 missions collectives)</li>
            <li className="py-1.5 pl-5 relative leading-[1.65] text-text-soft before:content-['•'] before:absolute before:left-1.5 before:text-teal-mid before:font-bold">Les missions relatives à l&apos;accompagnement des élèves (4 missions individuelles)</li>
          </ul>
        </div>

        <div id="coll" className="mb-8 pt-4">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Missions relatives à l&apos;accompagnement des écoles coopérantes</h2>

          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">1</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Informer les équipes éducatives, élèves et parents d&apos;élèves sur les aménagements raisonnables et l&apos;intégration permanente totale.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">2</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Assurer le lien entre les différents partenaires qui jouent un rôle de soutien aux élèves, notamment afin de faciliter l&apos;échange d&apos;expériences.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">3</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Accompagner et soutenir les membres de l&apos;équipe éducative des écoles coopérantes dans l&apos;organisation des aménagements raisonnables, notamment par le conseil ou la mise à disposition d&apos;outils.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">4</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Accompagner les écoles coopérantes dans l&apos;élaboration de protocoles d&apos;aménagements raisonnables lorsqu&apos;une prise en charge individuelle de l&apos;élève concerné par le pôle territorial s&apos;avère nécessaire. En d&apos;autres mots, un membre du personnel d&apos;un pôle territorial est un partenaire dans le cadre des réunions collégiales de concertation pour élaborer un protocole d&apos;aménagements raisonnables uniquement dans les cas où le pôle territorial est susceptible d&apos;accompagner individuellement un élève à besoins spécifiques inscrit dans l&apos;une de ses écoles coopérantes. Le rôle du pôle est défini dans le protocole en fonction des besoins spécifiques de l&apos;élève et des ressources du pôle.</p>
          </div>
        </div>

        <div id="ind" className="mb-8 pt-4">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">Missions relatives à l&apos;accompagnement des élèves</h2>

          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">1</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Accompagner individuellement les élèves présentant des besoins spécifiques dans le cadre de la mise en œuvre des aménagements raisonnables si cela s&apos;avère nécessaire au regard de leurs besoins et de leurs protocoles.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">2</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Accompagner individuellement les élèves présentant des besoins spécifiques sensori-moteurs nécessitant un suivi important dans le cadre des aménagements raisonnables.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">3</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Collaborer à l&apos;évaluation des protocoles d&apos;aménagements raisonnables et, le cas échéant, à l&apos;orientation vers l&apos;enseignement spécialisé en cas d&apos;insuffisance des aménagements.</p>
          </div>
          <div className="flex gap-3.5 p-4 bg-white border border-grey/50 rounded-rs mb-3">
            <div className="bg-navy text-teal font-fraunces text-[1.2rem] font-bold w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0">4</div>
            <p className="text-[0.93rem] leading-[1.65] m-0">Accompagner les élèves à besoins spécifiques dans le cadre du dispositif d&apos;intégration permanente totale pour les élèves issus de l&apos;enseignement spécialisé.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
