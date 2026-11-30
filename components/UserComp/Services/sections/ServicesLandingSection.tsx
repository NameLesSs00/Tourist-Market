"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePublicSiteServicesQuery } from "@/features/siteServices/useSiteServices";
import { SITE_SERVICES_CONFIG } from "@/components/UserComp/Services/config/siteServicesConfig";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ServicesLandingSectionProps {
  locale?: string;
}

const FALLBACK_IMAGE = "/homepage/hero/homeHeroBg.webp";

const SERVICE_ROUTES = Object.values(SITE_SERVICES_CONFIG).map((service) => ({
  id: service.id,
  path: service.routePath,
  image: {
    [SITE_SERVICES_CONFIG.carRental.id]: "/homepage/services/CarRentalM.jpg",
    [SITE_SERVICES_CONFIG.realEstate.id]: "/homepage/services/RealEstateM.jpg",
    [SITE_SERVICES_CONFIG.touristServices.id]: "/homepage/services/TouristServicesM.jpg",
    [SITE_SERVICES_CONFIG.vipAirport.id]: "/homepage/services/AirportM.png",
  }[service.id] ?? FALLBACK_IMAGE,
}));

export function ServicesLandingSection({ locale = "en" }: ServicesLandingSectionProps) {
  const dict = useClientDictionary();
  const { data: services = [], isLoading, isError, refetch } =
    usePublicSiteServicesQuery(locale);
  const routedServices = services.flatMap((service) => {
    const route = SERVICE_ROUTES.find((entry) => entry.id === service.id);
    return route
      ? [{
          ...service,
          href: `/${locale}/${route.path}`,
          fallbackImage: route.image,
          description:
            service.id === SITE_SERVICES_CONFIG.carRental.id
              ? dict.carRental.subtitle
              : service.description,
        }]
      : [];
  });
  const localServices = [
    {
      id: "hotel-deliveries",
      title: dict.services.items.hotelDeliveries.title,
      description: dict.hotelDeliveriesPage.hero.description,
      href: `/${locale}/hotel-deliveries`,
      image: "/homepage/services/HotelDeliveriesM.jpg",
    },
    {
      id: "transfer-service",
      title: dict.services.items.transferService.title,
      description: dict.transfer.hero.description,
      href: `/${locale}/services/transfer`,
      image: "/homepage/services/TransferServiceM.jpg",
    },
  ];
  const displayServices = [...routedServices, ...localServices];
  const cardAction = (id: string) => {
    if (id === SITE_SERVICES_CONFIG.realEstate.id) return dict.services.bookNow;
    if (id === "transfer-service") return dict.services.reserveNow;
    return dict.services.explore;
  };

  return (
    <section className="w-full bg-[#FFF4E5] pb-16 sm:pb-20 lg:pb-24">
      <div className="relative min-h-[320px] overflow-hidden bg-[#0E4A68] sm:min-h-[390px]">
        <div className="absolute inset-0 grid grid-cols-2 sm:grid-cols-4">
          {[
            "/homepage/services/TouristServicesM.jpg",
            "/homepage/services/CarRentalM.jpg",
            "/homepage/services/RealEstateM.jpg",
            "/homepage/services/AirportM.png",
          ].map((src) => (
            <div key={src} className="relative overflow-hidden">
              <Image src={src} alt="" fill priority sizes="25vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[#083952]/75" />
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative mx-auto flex min-h-[320px] max-w-[1440px] flex-col justify-center px-5 py-16 text-center sm:min-h-[390px] sm:px-8 lg:px-12"
        >
          <h1 className="font-poppins text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {dict.services.titlePrefix}{" "}<span className="text-[#F4DAB6]">{dict.services.titleAccent}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{dict.services.subtitle}</p>
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {isLoading && <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-[390px] animate-pulse rounded-2xl bg-[#0E4A68]/10" />)}</div>}
        {!isLoading && isError && (
          <div className="mx-auto max-w-xl rounded-2xl border border-[#0E4A68]/15 bg-white p-8 text-center shadow-sm">
            <p className="text-[#0E4A68]">{dict.services.errorLoading}</p>
            <button type="button" onClick={() => refetch()} className="mt-5 rounded-lg bg-[#0E4A68] px-5 py-2.5 font-semibold text-white transition hover:bg-[#083952]">{dict.services.retry}</button>
          </div>
        )}
        {!isLoading && !isError && displayServices.length === 0 && <p className="py-12 text-center text-[#646464]">{dict.services.emptyState}</p>}
        {!isLoading && displayServices.length > 0 && (
          <motion.div initial="hidden" animate="visible" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayServices.map((service) => {
              const image = "image" in service
                ? service.image
                : getBackendImageUrl(service.imageUrl) ?? service.fallbackImage;
              return (
                <motion.div key={service.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}>
                  <Link href={service.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#0E4A68]/12 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#D48C28]/35">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#0E4A68]/10"><Image src={image} alt={service.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6"><h2 className="text-[22px] font-bold leading-snug text-[#0B3F5A]">{service.title}</h2><p className="mt-3 line-clamp-4 text-[15px] font-medium leading-6 text-[#334155]">{service.description}</p><span className="mt-6 text-[15px] font-semibold text-[#B56E12]">{cardAction(service.id)}</span></div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ServicesLandingSection;
