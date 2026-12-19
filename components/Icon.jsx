import {
  Car, Bike, Zap, Truck, HeartPulse, Layers, Activity, Globe, Plane, Umbrella, PiggyBank, KeyRound, Briefcase, Gem, Users,
  Factory, Building2, Store, Package, HardHat, Cog, Forklift, Settings, Cpu, Stethoscope, UsersRound, Ambulance, Wallet,
  FileCheck, Receipt, Ship, ShieldAlert, Scale, GraduationCap, Gavel, Hammer, Server, Smartphone, Handshake, TrendingUp,
} from 'lucide-react';

const MAP = {
  Car, Bike, Zap, Truck, HeartPulse, Layers, Activity, Globe, Plane, Umbrella, PiggyBank, KeyRound, Briefcase, Gem, Users,
  Factory, Building2, Store, Package, HardHat, Cog, Forklift, Settings, Cpu, Stethoscope, UsersRound, Ambulance, Wallet,
  FileCheck, Receipt, Ship, ShieldAlert, Scale, GraduationCap, Gavel, Hammer, Server, Smartphone, Handshake, TrendingUp,
};

export default function Icon({ name, ...props }) {
  const C = MAP[name];
  return C ? <C aria-hidden="true" strokeWidth={1.9} {...props} /> : null;
}
