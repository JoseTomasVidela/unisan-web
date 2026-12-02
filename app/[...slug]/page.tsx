import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { AboutPage, ContactPage, IndustriesPage, QuotePage, SolutionPage, SolutionsPage } from "@/components/site-pages";
import { AssetCategoryPage, AssetDetailPage, AssetsIndexPage, getAssetCategoryName, getAssetName } from "@/components/assets-catalog";

type Props={params:Promise<{slug:string[]}>};
const consolidatedEquipmentRedirects:Record<string,string>={
  "tolvas-abiertas-5-a-12m3":"multibucket",
  "tolvas-abiertas-5-a-30-metros":"tolvas-abiertas",
  "tolvas-cerradas-12-15":"tolvas-cerradas",
};
const sanitaryAssetMetadata:Record<string,{title:string;description:string}>={
  "arnes-alzador":{title:"Arnés Alzador para Baños Químicos",description:"Conoce las características del arnés alzador de acero para izaje de baños químicos y revisa sus condiciones de arriendo."},
  "banos-minusvalidos":{title:"Baños Químicos Accesibles",description:"Revisa las características, medidas y condiciones de arriendo de los baños químicos accesibles disponibles en el catálogo de UNISAN."},
  "banos-quimicos-con-lavamanos":{title:"Baños Químicos con Lavamanos",description:"Baños químicos con lavamanos para arriendo mensual. Revisa sus características, medidas y condiciones de instalación."},
  "banos-quimicos-sin-lavamanos":{title:"Baños Químicos sin Lavamanos",description:"Baños químicos sin lavamanos con arriendo mensual y mantención según la frecuencia acordada. Revisa sus especificaciones."},
  "banos-sobre-carro":{title:"Baños Químicos sobre Carro",description:"Conoce las características de los baños químicos sobre carro, sus condiciones de arriendo y especificaciones de traslado."},
  "carro-urbano":{title:"Carro Urbano para Baños Químicos",description:"Revisa las características, medidas y condiciones de arriendo del carro urbano para traslado de baños químicos."},
  "casetas-de-vigilancia":{title:"Casetas de Vigilancia en Arriendo",description:"Conoce las características, medidas y condiciones de arriendo de las casetas de vigilancia disponibles en UNISAN."},
  "duchas-portatiles":{title:"Duchas Portátiles en Arriendo",description:"Revisa las características, medidas y condiciones de instalación y arriendo mensual de las duchas portátiles de UNISAN."},
  "lavamanos-portatiles":{title:"Lavamanos Portátiles en Arriendo",description:"Conoce las características, medidas y condiciones de instalación y arriendo mensual de los lavamanos portátiles de UNISAN."},
  "urinarios-simple-pasillo":{title:"Urinarios Portátiles en Arriendo",description:"Revisa las características, capacidad y condiciones de arriendo y mantención de los urinarios portátiles de UNISAN."},
};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const catalogRoot=slug[0]==="equipos"||slug[0]==="activos";
  if(slug[0]==="soluciones"&&(slug[1]==="banos-quimicos"||slug[1]==="unidades-sanitarias"))return {title:"Arriendo de Baños Químicos",description:"Arriendo y mantención de baños químicos para empresas, construcción, minería y eventos. Conoce las soluciones de UNISAN y solicita una cotización."};
  if(slug[0]==="soluciones"&&slug[1]==="trailer-lujo-eventos")return {title:"Eventos",description:"Baños premium, trailers de lujo y soluciones Unibox para eventos y proyectos temporales."};
  if(slug[0]==="soluciones"&&!slug[1])return {title:"Soluciones Ambientales y Baños Químicos",description:"Conoce las líneas de negocio de UNISAN: arriendo de baños químicos, gestión de residuos, economía circular, escombros, fosas y grasas."};
  if(catalogRoot&&!slug[1])return {title:"Equipos para Operaciones",description:"Explora equipos para apoyar requerimientos sanitarios, ambientales y operativos, incluidos baños químicos y equipamiento complementario."};
  if(catalogRoot&&slug[1]==="categoria"&&slug[2]){
    const name=getAssetCategoryName(slug[2]);
    return {title:name||"Equipos",description:name?`Explora ${name.toLowerCase()} en el catálogo de UNISAN.`:"Catálogo de equipos de UNISAN."};
  }
  if(catalogRoot&&slug[1]){
    const optimized=sanitaryAssetMetadata[slug[1]];
    if(optimized)return optimized;
    const name=getAssetName(slug[1]);
    return {title:name||"Equipos",description:name?`Conoce ${name} en el catálogo de equipos de UNISAN.`:"Catálogo de equipos de UNISAN."};
  }
  const label=slug.map(x=>x.replaceAll("-"," ")).join(" · ");
  return {title:label.charAt(0).toUpperCase()+label.slice(1),description:`Conoce las soluciones de UNISAN para ${label}.`};
}
export default async function RoutedPage({params}:Props){
  const {slug}=await params; const [first,second,third]=slug;
  if(first==="soluciones"&&second==="unidades-sanitarias")permanentRedirect("/soluciones/banos-quimicos");
  if((first==="activos"||first==="equipos")&&second&&consolidatedEquipmentRedirects[second])permanentRedirect(`/equipos/${consolidatedEquipmentRedirects[second]}`);
  if(first==="activos"&&second==="categoria"&&third==="unibox-y-traileres")permanentRedirect("/equipos/categoria/trailer");
  if(first==="activos")permanentRedirect(`/equipos${slug.length>1?`/${slug.slice(1).join("/")}`:""}`);
  if(first==="equipos"&&second==="categoria"&&third==="unibox-y-traileres")permanentRedirect("/equipos/categoria/trailer");
  if(first==="soluciones"&&second)return <SolutionPage slug={second}/>;
  if(first==="soluciones")return <SolutionsPage/>;
  if(first==="equipos"&&second==="categoria"&&third)return <AssetCategoryPage slug={third}/>;
  if(first==="equipos"&&second)return <AssetDetailPage slug={second}/>;
  if(first==="equipos")return <AssetsIndexPage/>;
  if(first==="industrias")return <IndustriesPage industry={second}/>;
  if(first==="nosotros")return <AboutPage/>;
  if(first==="contacto")return <ContactPage/>;
  if(first==="solicitar-cotizacion")return <QuotePage/>;
  return <SolutionsPage/>;
}
