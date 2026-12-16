"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/finance-admin-contract-team", "/services/vendor-administration-team", "/services/customer-support-contract-team", "/services/project-coordination-team", "/services/operations-contract-team", "/services/research-contract-team", "/services/sales-support-contract-team", "/services/recruitment-coordination-team"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
