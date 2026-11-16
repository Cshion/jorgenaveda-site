"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = Omit<ComponentProps<"a">, "href"> & { message?: string };

// El host no cambia sin recargar; la suscripción vacía permite hidratar el HTML estático.
const subscribe = () => () => {};

export function WhatsAppLink({ message, ...props }: Props) {
  const host = useSyncExternalStore(
    subscribe,
    () => window.location.host,
    () => undefined,
  );

  return <a {...props} href={buildWhatsAppUrl(message, host)} />;
}
