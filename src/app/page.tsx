import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <div className="bg-navy py-[60px] px-10 text-center relative overflow-hidden">
        <div className="absolute rounded-full bg-teal/10 w-[400px] h-[400px] -top-[100px] -right-[80px]"></div>
        <div className="absolute rounded-full bg-teal/10 w-[300px] h-[300px] -bottom-[80px] -left-[60px]"></div>

        <div className="inline-block bg-teal/20 text-teal text-[0.78rem] font-semibold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-5 relative z-10">
          Pôle territorial · Province de Namur
        </div>
        <h1 className="font-fraunces text-[2.6rem] text-white leading-[1.15] font-bold mb-4 relative z-10">
          Le <span className="text-teal">PARC</span>, c&apos;est quoi ?
        </h1>
        <p className="text-white/65 text-[1.05rem] max-w-[580px] mx-auto leading-[1.7] relative z-10">
          Pôle Aménagements Raisonnables Condrusien — nous accompagnons 126 écoles ordinaires de la province de Namur pour favoriser l&apos;inclusion des élèves à besoins spécifiques.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[860px] mx-auto mt-10 px-6 pb-10">
        <Link href="/missions" className="bg-teal-dark border-2 border-teal-mid rounded-r p-5 text-left cursor-pointer transition-all duration-200 hover:bg-[#255c58] hover:-translate-y-[3px] hover:shadow-hover">
          <div className="text-[1.5rem] mb-2.5">📋</div>
          <strong className="text-white block mb-2 text-[0.95rem] font-semibold">Nos missions</strong>
          <p className="text-[0.85rem] text-white/90 leading-[1.55] m-0">8 missions officielles pour accompagner élèves et équipes</p>
        </Link>
        <Link href="/interventions" className="bg-teal-dark border-2 border-teal-mid rounded-r p-5 text-left cursor-pointer transition-all duration-200 hover:bg-[#255c58] hover:-translate-y-[3px] hover:shadow-hover">
          <div className="text-[1.5rem] mb-2.5">🌳</div>
          <strong className="text-white block mb-2 text-[0.95rem] font-semibold">Nos interventions</strong>
          <p className="text-[0.85rem] text-white/90 leading-[1.55] m-0">IPT, EBS, Classe, Équipes, Prêt de matériel</p>
        </Link>
        <Link href="/contact" className="bg-teal-dark border-2 border-teal-mid rounded-r p-5 text-left cursor-pointer transition-all duration-200 hover:bg-[#255c58] hover:-translate-y-[3px] hover:shadow-hover">
          <div className="text-[1.5rem] mb-2.5">✉</div>
          <strong className="text-white block mb-2 text-[0.95rem] font-semibold">Nous contacter</strong>
          <p className="text-[0.85rem] text-white/90 leading-[1.55] m-0">Demande d&apos;intervention ou question générale</p>
        </Link>
      </div>

      <div className="max-w-[860px] mx-auto px-6 pb-20">
        <div className="mb-8">
          <h2 className="font-fraunces text-[1.22rem] text-teal-dark font-semibold mb-3.5 pb-2 border-b-2 border-teal">PARC, KESAKO ?</h2>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]"><strong>P·ôle A·ménagements R·aisonnables C·ondrusien</strong></p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Le PARC accompagne 126 écoles ordinaires fondamentales et secondaires de la Province de Namur dans le but de favoriser l&apos;inclusion des élèves à besoins spécifiques dans l&apos;enseignement ordinaire.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Pour y parvenir, nos missions se basent sur un mélange d&apos;expertises paramédicales et de pratiques pédagogiques innovantes. Notre équipe pluridisciplinaire travaille aux côtés d&apos;enseignants pour :
          </p>
          <ul className="list-none m-0 p-0 mb-3.5">
            <li className="py-1.5 pl-5 relative leading-[1.65] text-text-soft before:content-['•'] before:absolute before:left-1.5 before:text-teal-mid before:font-bold">Identifier les besoins spécifiques des élèves ;</li>
            <li className="py-1.5 pl-5 relative leading-[1.65] text-text-soft before:content-['•'] before:absolute before:left-1.5 before:text-teal-mid before:font-bold">Proposer des pistes d&apos;aménagements adaptées favorisant leur réussite scolaire et leur épanouissement ;</li>
            <li className="py-1.5 pl-5 relative leading-[1.65] text-text-soft before:content-['•'] before:absolute before:left-1.5 before:text-teal-mid before:font-bold">Informer et accompagner les équipes éducatives.</li>
          </ul>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Nous organisons également, sur demande, des séances d&apos;information et ateliers pour les équipes pédagogiques, et mettons à disposition des outils concrets, sur base scientifique et testés sur le terrain.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Au PARC, nous œuvrons chaque jour pour une école plus inclusive, où chaque enfant peut développer son potentiel.
          </p>
          <p className="leading-[1.75] text-text-soft mb-3.5 text-[1rem]">
            Parcourez notre site pour découvrir comment le PARC contribue concrètement à la vie des élèves et des écoles.
          </p>

          <div className="bg-[#FFF8E6] border-[1.5px] border-dashed border-[#E0B030] rounded-rs px-4 py-3 my-4 text-[0.88rem] text-[#8A6000] font-medium before:content-['⚠_']">
            Contenu en attente de validation
          </div>
        </div>
      </div>
    </div>
  );
}
