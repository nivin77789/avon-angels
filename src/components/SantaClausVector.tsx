import { useId } from "react";
import { motion } from "framer-motion";

export const NewYearSparkleVector = ({ className = "w-7 h-7" }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Golden firework starburst */}
    <path
      d="M32 6L35.5 22.5L52 16L39.5 28.5L56 32L39.5 35.5L52 48L35.5 41.5L32 58L28.5 41.5L12 48L24.5 35.5L8 32L24.5 28.5L12 16L28.5 22.5L32 6Z"
      fill="#FBBF24"
    />
    <circle cx="32" cy="32" r="7" fill="#FEF3C7" />
    <circle cx="14" cy="12" r="2.5" fill="#FDE68A" />
    <circle cx="52" cy="14" r="2" fill="#F87171" />
    <circle cx="50" cy="52" r="2.5" fill="#34D399" />
  </svg>
);

export const SantaBadgeVector = ({ className = "w-7 h-7" }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Hat */}
    <path d="M14 28C16 13 28 7 42 12C48 14 52 20 53 24L45 27C43 22 38 19 32 19C25 19 19 23 14 28Z" fill="#DC2626" />
    {/* Pom-pom */}
    <circle cx="53" cy="24" r="5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
    {/* Face */}
    <circle cx="32" cy="34" r="14" fill="#FDE0C8" />
    {/* Rosy cheeks */}
    <circle cx="24" cy="35" r="2.6" fill="#FB7185" opacity="0.65" />
    <circle cx="40" cy="35" r="2.6" fill="#FB7185" opacity="0.65" />
    {/* Eyes */}
    <circle cx="26.5" cy="31" r="1.8" fill="#1E293B" />
    <circle cx="37.5" cy="31" r="1.8" fill="#1E293B" />
    {/* Nose */}
    <circle cx="32" cy="34" r="2.5" fill="#EF4444" />
    {/* Hat fur trim */}
    <rect x="13" y="23" width="38" height="7" rx="3.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
    {/* Beard */}
    <path
      d="M17 36C17 48 24 56 32 56C40 56 47 48 47 36C44 39 39 40 32 40C25 40 20 39 17 36Z"
      fill="#FFFFFF"
      stroke="#E5E7EB"
      strokeWidth="1"
    />
    {/* Mustache */}
    <path
      d="M32 36C29 34 23 35 22 38C25 40 29 39 32 37.5C35 39 39 40 42 38C41 35 35 34 32 36Z"
      fill="#F8FAFC"
      stroke="#E2E8F0"
      strokeWidth="0.8"
    />
  </svg>
);

export const SantaClausVector = ({ className = "w-44 h-52" }: { className?: string }) => {
  const uid = useId().replace(/:/g, "");
  const coatId = `santaCoat-${uid}`;
  const hatId = `santaHatGrad-${uid}`;
  const giftId = `giftGreen-${uid}`;

  return (
    <motion.svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of Santa Claus waving with a gift"
      className={className}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id={coatId} x1="70" y1="115" x2="155" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id={hatId} x1="80" y1="15" x2="165" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={giftId} x1="28" y1="145" x2="62" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      {/* Snow Ground */}
      <ellipse cx="110" cy="242" rx="76" ry="12" fill="#FFFFFF" opacity="0.9" />
      <ellipse cx="110" cy="243" rx="64" ry="8" fill="#E2E8F0" opacity="0.55" />

      {/* Boots */}
      <rect x="78" y="218" width="24" height="22" rx="9" fill="#1E293B" />
      <rect x="118" y="218" width="24" height="22" rx="9" fill="#1E293B" />
      <path d="M74 234C74 230 82 228 96 228H102V240H78C75 240 74 237 74 234Z" fill="#0F172A" />
      <path d="M118 228H124C138 228 146 230 146 234C146 237 145 240 142 240H118V228Z" fill="#0F172A" />

      {/* Legs */}
      <rect x="81" y="196" width="20" height="26" rx="6" fill="#B91C1C" />
      <rect x="119" y="196" width="20" height="26" rx="6" fill="#B91C1C" />

      {/* Left Arm (holding gift) */}
      <path d="M74 134C56 142 48 158 55 170C60 176 72 172 78 160Z" fill="#DC2626" />
      <circle cx="54" cy="168" r="9" fill="#FFFFFF" />

      {/* Wrapped Gift Box */}
      <rect x="26" y="144" width="36" height="34" rx="6" fill={`url(#${giftId})`} stroke="#065F46" strokeWidth="1.5" />
      <rect x="41" y="144" width="6" height="34" fill="#FBBF24" />
      <rect x="26" y="158" width="36" height="6" fill="#FBBF24" />
      <path d="M44 144C38 136 32 140 36 144H44ZM44 144C50 136 56 140 52 144H44Z" fill="#FBBF24" />

      {/* Waving Right Arm */}
      <motion.g
        style={{ originX: "145px", originY: "136px" }}
        animate={{ rotate: [0, -10, 6, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M144 132C166 122 182 104 176 92C171 84 157 92 144 114Z" fill="#DC2626" />
        <circle cx="176" cy="92" r="10" fill="#FFFFFF" />
        <circle cx="178" cy="87" r="9" fill="#EF4444" />
      </motion.g>

      {/* Torso / Red Coat */}
      <path
        d="M68 132C68 112 85 104 110 104C135 104 152 112 152 132L158 202C158 210 151 214 144 214H76C69 214 62 210 62 202L68 132Z"
        fill={`url(#${coatId})`}
      />

      {/* Coat center fur trim & hem */}
      <rect x="104" y="116" width="12" height="90" rx="6" fill="#FFFFFF" />
      <rect x="60" y="199" width="100" height="16" rx="8" fill="#FFFFFF" />

      {/* Belt & Gold Buckle */}
      <rect x="63" y="166" width="94" height="15" rx="4" fill="#1E293B" />
      <rect x="97" y="163" width="26" height="21" rx="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
      <rect x="103" y="168" width="14" height="11" rx="2" fill="#1E293B" />

      {/* Santa Head */}
      <circle cx="110" cy="82" r="30" fill="#FDE0C8" />

      {/* Fluffy Beard */}
      <path
        d="M78 82C74 112 90 138 110 138C130 138 146 112 142 82C136 92 124 96 110 96C96 96 84 92 78 82Z"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />

      {/* Rosy Cheeks */}
      <circle cx="91" cy="84" r="5.5" fill="#FB7185" opacity="0.6" />
      <circle cx="129" cy="84" r="5.5" fill="#FB7185" opacity="0.6" />

      {/* Eyes & Eyebrows */}
      <path d="M92 67C95 64 100 64 103 67" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M117 67C120 64 125 64 128 67" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="98" cy="75" r="3.4" fill="#0F172A" />
      <circle cx="122" cy="75" r="3.4" fill="#0F172A" />
      <circle cx="99.2" cy="73.8" r="1.1" fill="#FFFFFF" />
      <circle cx="123.2" cy="73.8" r="1.1" fill="#FFFFFF" />

      {/* Mustache & Smile */}
      <path d="M94 94C98 103 122 103 126 94" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M110 86C102 80 88 83 86 92C93 95 103 93 110 89C117 93 127 95 134 92C132 83 118 80 110 86Z"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="1"
      />
      {/* Nose */}
      <circle cx="110" cy="82" r="5.5" fill="#EF4444" />

      {/* Santa Hat */}
      <path
        d="M76 58C80 28 104 16 136 24C152 28 164 42 167 52L147 59C141 47 128 42 112 42C96 42 84 48 76 58Z"
        fill={`url(#${hatId})`}
      />
      {/* Hat Brim & Pom-Pom */}
      <rect x="74" y="51" width="73" height="14" rx="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="168" cy="52" r="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
    </motion.svg>
  );
};

export default SantaClausVector;
