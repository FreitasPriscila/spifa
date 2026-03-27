import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  AlertTriangle, 
  FileText, 
  Leaf, 
  CreditCard, 
  Settings, 
  Bell, 
  Search,
  Menu,
  X,
  Droplets,
  Thermometer,
  Sun,
  Cpu,
  CheckCircle2,
  Info
} from 'lucide-react';

const SPIFA_GREEN = '#0B6E42';
const SPIFA_YELLOW = '#E5A822';

// --- MOCK DATA ---
const historyData = [
  15, 18, 14, 12, 16, 22, 28, 32, 26, 28, 
  45, 42, 35, 20, 18, 16, 24, 32, 38, 35, 
  40, 38, 34, 38, 35, 25, 18, 19, 22, 25
];

const weeklyData = [
  { day: 'Seg', value: 30 },
  { day: 'Ter', value: 35 },
  { day: 'Qua', value: 45 },
  { day: 'Qui', value: 25 },
  { day: 'Sex', value: 40 },
  { day: 'Sáb', value: 32 },
  { day: 'Dom', value: 28 },
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-800 overflow-hidden">
      
      {/* --- SIDEBAR --- */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B6E42] text-white transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center justify-between px-4 bg-[#095A35]">
          <div className="flex items-center gap-2">
            {/* Logo SVG Customizada */}
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 90C27.9086 90 10 72.0914 10 50C10 27.9086 27.9086 10 50 10C55 10 65 15 65 25C65 35 55 45 40 45C30 45 25 35 25 25" stroke="#E5A822" strokeWidth="6" strokeLinecap="round"/>
              <path d="M25 25C25 50 40 80 65 80C80 80 90 70 90 60C90 50 80 40 65 40C50 40 35 55 35 70" stroke="#4ade80" strokeWidth="6" strokeLinecap="round"/>
              <circle cx="65" cy="50" r="12" fill="#E5A822"/>
              <path d="M72 42L85 30M75 58L88 70" stroke="#E5A822" strokeWidth="4" strokeLinecap="round"/>
            </svg>
            <div>
              <h1 className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'Arial, sans-serif' }}>SPIFA</h1>
            </div>
          </div>
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-1 px-3">
          {[
            { name: 'Dashboard', icon: LayoutDashboard },
            { name: 'Monitoramento', icon: Activity },
            { name: 'Alertas', icon: AlertTriangle },
            { name: 'Relatórios', icon: FileText },
            { name: 'Vegetação', icon: Leaf },
            { name: 'Assinatura', icon: CreditCard },
            { name: 'Configurações', icon: Settings },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.name 
                  ? 'bg-[#E5A822] text-[#0B6E42] font-semibold shadow-md' 
                  : 'text-green-50 hover:bg-[#095A35]'
              }`}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex flex-1 flex-col overflow-hidden">
        
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm md:px-6 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden text-gray-600 hover:text-[#0B6E42]" 
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-semibold text-gray-800 hidden sm:block">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative text-gray-500 hover:text-[#0B6E42] transition-colors">
              <Bell size={20} />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">3</span>
            </button>
            <div className="h-8 w-8 overflow-hidden rounded-full border-2 border-[#E5A822]">
              <img src="https://i.pravatar.cc/150?img=33" alt="Usuário" className="h-full w-full object-cover" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#f3f6f4]">
          <div className="mx-auto max-w-7xl space-y-6">
            
            {/* Row 1: Real-time & Alerts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              
              {/* Real-time Monitoring Group */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-800">Monitoramento em Tempo Real</h3>
                  <button className="text-gray-400 hover:text-gray-600"><Menu size={18} /></button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Umidade */}
                  <div className="bg-blue-50/50 rounded-lg p-4 border border-blue-100">
                    <div className="flex items-center gap-2 text-blue-600 mb-2">
                      <Droplets size={18} />
                      <span className="text-sm font-medium">Umidade do Solo</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-gray-800">35%</span>
                      <span className="text-sm font-medium text-[#0B6E42]">(Normal)</span>
                    </div>
                    {/* Mini sparkline */}
                    <svg className="w-full h-8 mt-3" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path d="M0 20 Q 25 5, 50 15 T 100 10" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Temperatura */}
                  <div className="bg-orange-50/50 rounded-lg p-4 border border-orange-100">
                    <div className="flex items-center gap-2 text-orange-600 mb-2">
                      <Thermometer size={18} />
                      <span className="text-sm font-medium">Temperatura Atual</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-gray-800">28°C</span>
                    </div>
                    <svg className="w-full h-8 mt-3" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path d="M0 25 Q 25 20, 50 10 T 100 5" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Luminosidade */}
                  <div className="bg-yellow-50/50 rounded-lg p-4 border border-yellow-100">
                    <div className="flex items-center gap-2 text-yellow-600 mb-2">
                      <Sun size={18} />
                      <span className="text-sm font-medium">Luminosidade</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-gray-800">600 <span className="text-lg text-gray-500">lux</span></span>
                    </div>
                    <svg className="w-full h-8 mt-3" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <path d="M0 15 Q 25 5, 50 20 T 100 10" fill="none" stroke="#E5A822" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Alerts */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Alertas e Notificações</h3>
                <div className="space-y-4">
                  <div className="flex gap-3 items-start border-l-4 border-red-500 bg-red-50 p-3 rounded-r-lg">
                    <AlertTriangle size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Alerta: Zona 2 Umidade &lt; 30%</p>
                      <p className="text-xs text-gray-500 mt-1">Acionado há 1 hora</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 items-start border-l-4 border-[#E5A822] bg-yellow-50 p-3 rounded-r-lg">
                    <Info size={18} className="text-[#E5A822] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">Aviso: Temp. Crítica (Apiário 3)</p>
                      <p className="text-xs text-gray-500 mt-1">Acionado há 5 min</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              
              {/* Weekly Bar Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
                <h3 className="text-lg font-bold text-gray-800 mb-1">Consumo Hídrico Semanal</h3>
                <p className="text-sm text-gray-500 mb-6">Volume estimado em litros</p>
                
                <div className="flex-1 flex items-end justify-between gap-2 h-48 mt-auto pt-4 relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-400 pb-6 pointer-events-none">
                    <div className="flex items-center border-b border-gray-100 w-full h-0"><span className="absolute -mt-2 -ml-5">50</span></div>
                    <div className="flex items-center border-b border-gray-100 w-full h-0"><span className="absolute -mt-2 -ml-5">40</span></div>
                    <div className="flex items-center border-b border-gray-100 w-full h-0"><span className="absolute -mt-2 -ml-5">30</span></div>
                    <div className="flex items-center border-b border-gray-100 w-full h-0"><span className="absolute -mt-2 -ml-5">20</span></div>
                    <div className="flex items-center border-b border-gray-100 w-full h-0"><span className="absolute -mt-2 -ml-5">10</span></div>
                    <div className="flex items-center w-full h-0"><span className="absolute -mt-2 -ml-4">0</span></div>
                  </div>
                  
                  {/* Bars */}
                  {weeklyData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center w-full z-10">
                      <div 
                        className="w-full max-w-[32px] bg-[#0B6E42] rounded-t-sm hover:bg-[#095A35] transition-all cursor-pointer"
                        style={{ height: `${(data.value / 50) * 100}%` }}
                        title={`${data.value} Litros`}
                      ></div>
                      <span className="text-xs text-gray-500 mt-2">{data.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 30-Day Line Chart */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Histórico de Umidade do Solo (30 Dias)</h3>
                </div>
                
                <div className="flex-1 relative h-48 w-full">
                  {/* Y Axis Labels */}
                  <div className="absolute left-0 inset-y-0 flex flex-col justify-between text-xs text-gray-400 pb-6 w-8">
                    <span>50%</span>
                    <span>40%</span>
                    <span>30%</span>
                    <span>20%</span>
                    <span>10%</span>
                    <span>0%</span>
                  </div>

                  {/* Chart Area */}
                  <div className="absolute left-8 right-0 inset-y-0 pb-6">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                      {[50, 40, 30, 20, 10, 0].map((val) => (
                        <div key={val} className="w-full border-b border-gray-100 h-0" />
                      ))}
                    </div>

                    {/* Critical Threshold Line (30%) */}
                    <div className="absolute w-full border-b-2 border-dashed border-red-500 h-0 top-[40%] z-10" />
                    <span className="absolute text-xs text-red-500 font-semibold -top-4 left-4 z-10 top-[35%] bg-white px-1">Limiar Crítico (30%)</span>

                    {/* SVG Line Chart */}
                    <svg className="w-full h-full relative z-0" preserveAspectRatio="none" viewBox="0 0 300 100">
                      <defs>
                        <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0B6E42" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#0B6E42" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      
                      {/* Generates polygon for fill */}
                      <polygon 
                        points={`0,100 ${historyData.map((val, i) => `${i * 10.34},${100 - (val * 2)}`).join(' ')} 300,100`}
                        fill="url(#colorMoisture)"
                      />
                      
                      {/* Generates polyline for stroke */}
                      <polyline 
                        fill="none" 
                        stroke="#0B6E42" 
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={historyData.map((val, i) => `${i * 10.34},${100 - (val * 2)}`).join(' ')}
                      />
                    </svg>
                  </div>
                  
                  {/* X Axis Labels */}
                  <div className="absolute bottom-0 left-8 right-0 flex justify-between text-xs text-gray-400">
                    <span>0</span>
                    <span>6</span>
                    <span>10</span>
                    <span>14</span>
                    <span>18</span>
                    <span>21</span>
                    <span>24</span>
                    <span>27</span>
                    <span>30</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Bottom Cards */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              
              {/* Recommendations */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Recomendações de Irrigação Automática</h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 flex gap-4 items-start">
                  <div className="bg-white p-2 rounded-full shadow-sm text-[#0B6E42]">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Vegetação Apícola (Lavanda/Alecrim) - Zona Norte</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Com base no histórico recente e previsão de seca, recomenda-se acionar a irrigação gotejante por <strong>45 minutos</strong> hoje ao entardecer para manter a floração ideal.
                    </p>
                    <button className="mt-3 text-sm font-medium text-white bg-[#0B6E42] hover:bg-[#095A35] px-4 py-2 rounded-md transition-colors">
                      Acionar Irrigação Agora
                    </button>
                  </div>
                </div>
              </div>

              {/* Hardware & Billing Stack */}
              <div className="flex flex-col gap-6">
                
                {/* IoT Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Status: Módulos ESP32 (IoT)</h3>
                    <Cpu size={18} className="text-gray-400" />
                  </div>
                  <div className="flex items-end gap-2 mt-2">
                    <span className="text-3xl font-bold text-gray-800">8 / 10</span>
                    <span className="text-sm font-medium text-gray-500 mb-1">Módulos Online</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                    <div className="bg-[#0B6E42] h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>

                {/* Subscription Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 border-l-4 border-l-[#E5A822]">
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2">Plano de Assinatura</h3>
                  <p className="text-gray-600 text-sm">Assinatura Mensal (R$ 29/mês)</p>
                  <div className="flex items-center gap-2 mt-3 text-[#0B6E42]">
                    <CheckCircle2 size={18} />
                    <span className="font-semibold text-sm">Plano Ativo</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}