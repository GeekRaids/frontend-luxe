import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      navbar: {
        talentRoster: "Celebrities",
        getVipCard: "Get VIP Card",
        charityImpact: "Charity Impact",
        dispatchTracking: "Dispatch Tracking",
        memberLogin: "Member Login",
        requestAccess: "Request Access"
      },
      home: {
        exclusiveAccess: "Exclusive Access To",
        globalIcons: "Global Icons",
        heroDesc: "The premier VIP fanclub where true fans secure private virtual experiences, backstage physical meet & greets, and exclusive engagement with the world's elite celebrities.",
        requestVip: "Request VIP Access",
        generateFanCard: "Generate Fan Card",
        membershipTiers: "Membership Tiers",
        tierDesc: "Ascend through the ranks to unlock unprecedented access to your favorite stars.",
        featuredIcons: "Featured Icons",
        featuredDesc: "Currently accepting private reserves.",
        viewFullRoster: "View full roster",
        vipSpheres: "VIP Spheres",
        spheresDesc: "Enter the domain of your favorite celebrity.",
        applyNow: "Apply Now"
      },
      footer: {
        desc: "The exclusive fanclub ecosystem granting you unprecedented access to reserve experiences with global icons.",
        vipAccess: "VIP Access",
        hollywood: "Hollywood Elite",
        heavyMetal: "Heavy Metal Vanguard",
        claimCard: "Claim VIP Card",
        charityTracker: "Charity Tracker",
        membership: "Membership",
        apply: "Apply for Access",
        portal: "Member Portal",
        dispatch: "Dispatch",
        dispatchDesc: "Receive invitations to private virtual experiences and physical meet & greets.",
        rights: "Luxe VIP Fanclub. All rights reserved.",
        privacy: "Privacy Vault",
        terms: "Membership Terms"
      },
      track: {
        title: "Global Dispatch Network",
        desc: "Secure tracking for your physical merchandise, VIP packages, and charity contributions.",
        placeholder: "Enter ID (e.g. LUX-8211)",
        button: "Track Dispatch",
        status: "Status",
        dispatched: "Dispatched",
        inTransit: "In Transit",
        delivered: "Delivered",
        pending: "Pending Protocol"
      }
    }
  },
  es: {
    translation: {
      navbar: {
        talentRoster: "Celebridades",
        getVipCard: "Obtener Tarjeta VIP",
        charityImpact: "Impacto Benéfico",
        dispatchTracking: "Rastreo de Paquetes",
        memberLogin: "Acceso a Miembros",
        requestAccess: "Solicitar Acceso"
      },
      home: {
        exclusiveAccess: "Acceso Exclusivo A",
        globalIcons: "Iconos Globales",
        heroDesc: "El club de fans VIP premium donde los verdaderos seguidores aseguran experiencias virtuales privadas, encuentros físicos en el backstage y participación exclusiva con las élites célebres mundiales.",
        requestVip: "Solicitar Acceso VIP",
        generateFanCard: "Generar Tarjeta de Fan",
        membershipTiers: "Niveles de Membresía",
        tierDesc: "Asciende en los niveles para desbloquear un acceso sin precedentes a tus estrellas favoritas.",
        featuredIcons: "Iconos Destacados",
        featuredDesc: "Aceptando reservas privadas actualmente.",
        viewFullRoster: "Ver catálogo completo",
        vipSpheres: "Esferas VIP",
        spheresDesc: "Entra al dominio de tu celebridad favorita.",
        applyNow: "Aplicar Ahora"
      },
      footer: {
        desc: "El ecosistema exclusivo del club de fans que te otorga un acceso sin precedentes para reservar experiencias con iconos globales.",
        vipAccess: "Acceso VIP",
        hollywood: "Élite de Hollywood",
        heavyMetal: "Vanguardia del Heavy Metal",
        claimCard: "Reclamar Tarjeta VIP",
        charityTracker: "Rastreador de Caridad",
        membership: "Membresía",
        apply: "Aplicar para Acceso",
        portal: "Portal de Miembros",
        dispatch: "Despachos",
        dispatchDesc: "Recibe invitaciones a experiencias virtuales privadas y encuentros físicos.",
        rights: "Luxe Club VIP. Todos los derechos reservados.",
        privacy: "Bóveda de Privacidad",
        terms: "Términos de Membresía"
      },
      track: {
        title: "Red Global de Despacho",
        desc: "Rastreo seguro para tu mercancía física, paquetes VIP y contribuciones benéficas.",
        placeholder: "Ingresa tu ID (ej. LUX-8211)",
        button: "Rastrear Despacho",
        status: "Estado",
        dispatched: "Despachado",
        inTransit: "En Tránsito",
        delivered: "Entregado",
        pending: "Protocolo Pendiente"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
