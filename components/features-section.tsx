import { FocusPhone } from "@/components/focus-phone";
import { Icon } from "@/components/icons";
import { ProductDemo } from "@/components/product-demo";
import type { SiteContent } from "@/content/site";

export function FeaturesSection({
  features,
  comparison,
  sceneImage,
}: {
  features: SiteContent["features"];
  comparison: SiteContent["comparison"];
  sceneImage: string;
}) {
  return (
    <section className="section section--features" id="features">
      <div className="section-heading">
        <h2>Focus that fits real life.</h2>
        <p>
          Start a session now, let a schedule begin later, and keep the tools
          your day actually needs.
        </p>
      </div>
      <ProductDemo sceneImage={sceneImage} />
      <div className="feature-rail">
        {features.map((feature) => (
          <article key={feature.title}>
            <span className="feature-icon">
              <Icon name={feature.glyph} />
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
      <div className="comparison-band">
        <h2>The difference is where the off-switch lives.</h2>
        <div className="comparison-grid">
          <div className="comparison-side comparison-side--left">
            <h3>{comparison.leftTitle}</h3>
            <ul>
              {comparison.left.map((item) => (
                <li key={item}>
                  <Icon name="close" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="comparison-phone">
            <FocusPhone compact />
          </div>
          <div className="comparison-side comparison-side--right">
            <h3>{comparison.rightTitle}</h3>
            <ul>
              {comparison.right.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a className="button button--light focus-ring" href="#faq">
          Explore the details
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
