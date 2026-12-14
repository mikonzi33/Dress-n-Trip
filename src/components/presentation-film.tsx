export function PresentationFilm() {
  return (
    <section className="presentation-film" aria-labelledby="presentation-title">
      <div className="section presentation-film-grid">
        <div className="presentation-film-copy">
          <span className="eyebrow">Le projet en mouvement</span>
          <h2 id="presentation-title">
            Une idée à voir.
            <br />
            <em>Un geste à comprendre.</em>
          </h2>
          <p>
            Du premier prototype à l’animation du principe : découvrez comment organiser les
            vêtements, ajuster les tablettes et imaginer le passage de la valise à l’armoire.
          </p>
          <ul className="presentation-highlights">
            <li>Préparer et répartir ses vêtements.</li>
            <li>Adapter la hauteur des espaces de rangement.</li>
            <li>Découvrir l’usage en suspension envisagé.</li>
          </ul>
          <p id="presentation-context" className="presentation-context">
            Film de présentation du projet fourni par l’équipe : photographies du prototype et
            animations de principe. Les scènes illustrées ne définissent pas les caractéristiques
            finales de l’Atelier. L’étanchéité, le maintien et la réduction du froissement restent
            des objectifs à tester.
          </p>
          <details className="presentation-description">
            <summary>Lire la description de la vidéo</summary>
            <p>
              Film vertical de 1 min 10, sans piste audio. Les explications apparaissent à l’écran.
            </p>
            <ol>
              <li>
                <strong>Début :</strong> le nom Dress’n Trip, puis une photographie du prototype
                chargé dans une valise cabine, présenté comme imprimé en 3D.
              </li>
              <li>
                <strong>Principe :</strong> une animation place des vêtements pliés dans un cadre et
                déplace les tablettes pour adapter les espaces.
              </li>
              <li>
                <strong>Objectifs :</strong> des animations illustrent le maintien des vêtements et
                la protection contre un liquide. Ces résultats ne sont pas encore validés par des
                essais.
              </li>
              <li>
                <strong>À destination :</strong> le module est illustré suspendu dans une armoire,
                puis remis en valise au départ. La suspension de l’Atelier reste à développer et
                tester.
              </li>
              <li>
                <strong>Fin :</strong> un récapitulatif du concept et une invitation au
                questionnaire du projet ; aucun questionnaire n’est intégré à ce lecteur.
              </li>
            </ol>
          </details>
        </div>
        <figure className="presentation-player">
          <video
            controls
            playsInline
            muted
            preload="none"
            width={1080}
            height={1920}
            poster="/videos/dress-n-trip-poster.webp"
            aria-label="Film de présentation Dress’n Trip"
            aria-describedby="presentation-context presentation-caption"
          >
            <source src="/videos/dress-n-trip-presentation.mp4" type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo.
          </video>
          <figcaption id="presentation-caption">
            Présentation du projet · 1 min 10 · Sans audio
          </figcaption>
          <a className="text-link" href="/videos/dress-n-trip-presentation.mp4">
            Ouvrir la vidéo directement
          </a>
        </figure>
      </div>
    </section>
  );
}
