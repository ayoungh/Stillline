import { Icon } from "@/components/icons";
import { ProductDemo } from "@/components/product-demo";
import type { SiteContent } from "@/content/site";
import type { CSSProperties } from "react";

export function WorkflowSection({
  workflow,
  sceneImage,
}: {
  workflow: SiteContent["workflow"];
  sceneImage: string;
}) {
  return (
    <section
      className="section section--product"
      id="how-it-works"
      aria-labelledby="workflow-title"
    >
      <div className="section-heading">
        <span className="section-brand">STILL·LINE</span>
        <h2 id="workflow-title">A boundary that stays put.</h2>
        <p>
          Set focus from your computer, keep essential tools available, and
          make the distracting parts harder to reach.
        </p>
      </div>
      <ProductDemo compact sceneImage={sceneImage} />
      <div
        className="workflow-band"
        style={
          {
            "--scene-image": `url("${sceneImage}")`,
          } as CSSProperties
        }
      >
        <div className="workflow-grid">
          {workflow.map((item) => (
            <article className="workflow-step" key={item.step}>
              <Icon name={item.glyph} />
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <a className="button button--dark focus-ring" href="#demo">
          See how it works
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
