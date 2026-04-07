export const colors = {
  primary: "#1B5E3B",       // forest green
  secondary: "#2E7D52",     // leaf green
  cta: "#F5A623",           // turmeric gold
  alert: "#E8593C",         // chilli red
  bg: "#F5F5F0",            // cream
  
  gradients: {
    forest: "linear-gradient(135deg, #1B5E3B 0%, #2E7D52 100%)",
    sun: "linear-gradient(135deg, #F5A623 0%, #FF8C00 100%)",
    indigo: "linear-gradient(135deg, #5B4BDB 0%, #4032A8 100%)",
    sage: "linear-gradient(135deg, #4C8C4A 0%, #3D703B 100%)",
    amber: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
    cerulean: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
    clay: "linear-gradient(135deg, #B45309 0%, #92400E 100%)"
  },
  
  module: {
    food: "#4C8C4A",        // sage
    ai: "#5B4BDB",          // indigo
    habit: "#F59E0B",       // amber
    health: "#0EA5E9",      // cerulean
    waste: "#B45309"        // clay
  }
};

export const theme = {
  colors,
  borderRadius: {
    card: "24px",  // Increased for modern look
    button: "12px",
    pill: "32px"
  },
  shadows: {
    soft: "0 8px 30px rgba(0, 0, 0, 0.04)",
    premium: "0 10px 40px rgba(0, 0, 0, 0.08)",
    active: "0 4px 15px rgba(0, 0, 0, 0.15)"
  }
};
