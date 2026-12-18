import type { Metadata } from "next";
import { ChargeAnalysisPage } from "../../components/audita/ChargeAnalysisPage";

export const metadata: Metadata = {
  title: "Caso Itaú: Análise de Cobranças em Faturas e Extratos",
  description: "Confira seguros, tarifas e juros nas faturas do Itaú e Itaucard. A Audita separa os encargos do rotativo e do parcelamento para você revisar.",
  alternates: { canonical: "/analise-cobrancas-indevidas" },
  openGraph: {
    title: "O Itaú cobrou um seguro que você não contratou?",
    description: "Envie faturas e extratos para conferir seguros, tarifas e juros do cartão, inclusive possíveis cobranças em duplicidade.",
    url: "/analise-cobrancas-indevidas",
    images: [{ url: "/images/hero-cobrancas-indevidas.png", width: 1672, height: 941 }],
  },
};

export default function Page() { return <ChargeAnalysisPage />; }
