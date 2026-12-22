import { useCart } from "@/contexts/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

const MIN_TOTAL = 500;
const MIN_PRIORITY = 100;

const label = "font-mono text-[11px] font-medium uppercase tracking-[0.14em]";

/** Medidor del pedido: etiqueta, valor mono y una barra fina. El estado va en palabra, no solo en color. */
const Meter = ({ name, value, min }: { name: string; value: number; min: number }) => {
  const done = value >= min;
  return (
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between gap-2">
        <span className={`${label} text-graphite-muted`}>{name}</span>
        <span className={`whitespace-nowrap font-mono text-[13px] tabular-nums ${done ? "text-status-okDark" : "text-graphite-ink"}`}>
          {done && <span className="sr-only">Completo: </span>}
          {value}
          <span className="text-graphite-muted"> / {min}</span>
          {done && <span aria-hidden="true"> ✓</span>}
        </span>
      </div>
      <div className="mt-1.5 h-[2px] bg-graphite-rule" aria-hidden="true">
        <div
          className={`h-full ${done ? "bg-status-okDark" : "bg-brass"}`}
          style={{ width: `${Math.min(100, (value / min) * 100)}%` }}
        />
      </div>
    </div>
  );
};

const FloatingCart = () => {
  const { getTotalItems, getTotalPlugs, getBinarySegmentCount, canSubmitOrder } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const totalItems = getTotalItems();
  const totalPlugs = getTotalPlugs();
  const priorityCount = getBinarySegmentCount();
  const orderStatus = canSubmitOrder();

  // En la portada ya está el formulario de cotización.
  if (location.pathname === "/" || totalItems === 0) return null;

  const goToQuote = () => {
    if (orderStatus.valid) navigate("/", { state: { scrollTo: "order-form" } });
  };

  return (
    <>
      {/* Reserva espacio en móvil para que la barra no tape el final de la página */}
      <div className="h-48 md:hidden" aria-hidden="true" />

      <aside
        aria-label="Tu cotización"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-graphite-rule bg-graphite text-graphite-ink shadow-[0_-12px_32px_-16px_hsl(225_8%_10%/0.5)] md:inset-x-auto md:bottom-28 md:right-6 md:w-[340px] md:border"
      >
        <div className="space-y-3 px-4 py-3 md:p-4">
          <div className="flex items-center justify-between">
            <span className={`${label} text-brass-light`}>Tu cotización</span>
            <span className="font-mono text-[13px] text-graphite-muted">
              {totalItems} {totalItems === 1 ? "pieza" : "piezas"}
            </span>
          </div>

          {totalPlugs > 0 && (
            <div className="space-y-2.5">
              <Meter name="Sellos" value={totalPlugs} min={MIN_TOTAL} />
              <Meter name="Prioritarios" value={priorityCount} min={MIN_PRIORITY} />
            </div>
          )}

          {!orderStatus.valid && orderStatus.message && (
            <p className="text-[13px] leading-[18px] text-status-errorDark" role="status">
              {orderStatus.message}
            </p>
          )}

          <button
            type="button"
            onClick={goToQuote}
            disabled={!orderStatus.valid}
            className="inline-flex h-11 w-full items-center justify-center gap-3 rounded-[2px] bg-prokar text-[15px] font-medium text-white transition-colors duration-150 hover:bg-prokar-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-light disabled:cursor-not-allowed disabled:bg-graphite-2 disabled:text-graphite-muted"
          >
            Solicitar cotización
            <span className="font-mono font-normal" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default FloatingCart;
