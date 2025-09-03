import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Mock data (fictício)
const db = {
  metrics: { revenue: 12450, customers: 156, lowStock: 3, points: 1280 },
  schedule: [
    { time: '09:00', customer: 'João Silva', service: 'Corte + Barba' },
    { time: '09:30', customer: 'Maria Santos', service: 'Hidratação' },
    { time: '10:00', customer: 'Pedro Souza', service: 'Corte' },
    { time: '11:00', customer: 'Lucas Alves', service: 'Combo' },
    { time: '12:00', customer: 'Ana Paula', service: 'Combo' }
  ],
  customers: [
    { id: 1, name: 'João Silva', points: 320, level: 'Ouro' },
    { id: 2, name: 'Maria Santos', points: 120, level: 'Prata' },
    { id: 3, name: 'Pedro Souza', points: 80, level: 'Bronze' }
  ],
  services: [
    { id: 1, name: 'Corte', price: 40, duration: 30 },
    { id: 2, name: 'Barba', price: 30, duration: 25 },
    { id: 3, name: 'Combo Corte + Barba', price: 65, duration: 55 },
    { id: 4, name: 'Hidratação', price: 45, duration: 35 }
  ],
  stock: [
    { id: 1, name: 'Lâmina', qty: 18 },
    { id: 2, name: 'Shampoo', qty: 6 },
    { id: 3, name: 'Cera Modeladora', qty: 2 }
  ]
};

app.get('/', (req,res)=> res.json({ok:true, name:'BarberPro API', version:'0.1.0'}));
app.get('/api/metrics', (req,res)=> res.json(db.metrics));
app.get('/api/schedule', (req,res)=> res.json(db.schedule));
app.get('/api/customers', (req,res)=> res.json(db.customers));
app.get('/api/services', (req,res)=> res.json(db.services));
app.get('/api/stock', (req,res)=> res.json(db.stock));

app.post('/api/customers/:id/points', (req,res)=>{
  const id = Number(req.params.id);
  const { points = 0 } = req.body || {};
  const c = db.customers.find(x=>x.id===id);
  if(!c) return res.status(404).json({error:'Cliente não encontrado'});
  c.points += Number(points);
  return res.json(c);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('BarberPro API rodando na porta ' + PORT));
