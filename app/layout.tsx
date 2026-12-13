import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "FlowBrief — From Client Brief to Delivery",
 description: "Turn client requirements into a project scope, workflow, proposal and handoff checklist."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
