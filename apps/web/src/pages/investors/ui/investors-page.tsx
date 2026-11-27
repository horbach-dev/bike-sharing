import { ArrowUpRight, FileText, Route } from "lucide-react";
import { Link } from "react-router-dom";
import { publicAsset } from "@/shared/lib/public-asset";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { WebBackButton } from "@/shared/ui/web-back-button";
import "./investors-page.css";

const presentations = [
  {
    number: "01",
    title: "Бизнес-план для инвестора",
    summary: "Сценарии до сентября 2027 года, экономика аренды без собственного парка, инфраструктура и юридическая смета.",
    href: "investors/01-business-plan.pdf",
    image: "brand/nha-trang-scoot-promo.png",
    label: "PDF · 21 страница",
  },
  {
    number: "02",
    title: "Маркетинговый план",
    summary: "Как превращать просмотры Reels и постов в заявки и аренды: воронка, бюджет теста и стоимость привлечения.",
    href: "investors/02-marketing-plan.pdf",
    image: "brand/tile-cafe.png",
    label: "PDF · 11 страниц",
  },
] as const;

export function InvestorsPage() {
  return (
    <main className="investors-page">
      <header className="investors-header">
        <Link className="investors-brand" to="/" aria-label="Scoot Nha Trang, главная">
          <img src={publicAsset("brand/nha-trang-scoot-mark.png")} alt="" />
          <span><b>SCOOT</b><small>NHA TRANG</small></span>
        </Link>
        <WebBackButton className="investors-back" />
      </header>

      <section className="investors-intro">
        <p className="investors-kicker">SCOOT NHA TRANG · НОЯБРЬ 2026</p>
        <h1>Материалы для инвесторов</h1>
        <p>Начинаем с аренды байков через местных партнёров. В двух презентациях: как проверим спрос и сколько стоит запуск.</p>
      </section>

      <section className="investors-grid" aria-label="Презентации для инвесторов">
        {presentations.map(({ number, title, summary, href, image, label }) => (
          <Card key={number} className="investors-document">
            <div className="investors-document-image">
              <img src={publicAsset(image)} alt="" />
              <span>{number}</span>
            </div>
            <CardHeader className="investors-document-header">
              <p className="investors-document-label"><FileText aria-hidden="true" size={16} />{label}</p>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="investors-document-content">
              <p>{summary}</p>
              <a
                className={cn(buttonVariants({ variant: "outline" }), "investors-document-action")}
                href={publicAsset(href)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Открыть PDF: ${title}`}
              >
                Открыть PDF <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      <footer className="investors-footer">
        <a
          className={buttonVariants({ variant: "ghost" })}
          href={publicAsset("investors/03-app-roadmap.html")}
        >
          <Route aria-hidden="true" size={17} /> Архив: роадмап приложения
        </a>
        <a
          className={buttonVariants()}
          href="https://t.me/horbachAI"
          target="_blank"
          rel="noreferrer"
        >
          Связаться в Telegram <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </footer>
    </main>
  );
}
