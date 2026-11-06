import CountdownTimer from '@/app/components/CountdownTimer';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12 text-gray-900"
        >
          Implementación de la Nueva Ley
        </motion.h1>
        <CountdownTimer />
      </div>
    </main>
  );
}
