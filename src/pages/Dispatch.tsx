import { useState } from 'react';
import {
  Truck, User, MapPin, Clock, Star, CheckCircle2, Phone,
  Activity, Wrench, Coffee, Calendar, AlertTriangle, Plus,
  Navigation, Zap,
} from 'lucide-react';
import clsx from 'clsx';
import { mockCrew, mockVehicles, mockJobs, SERVICE_LABELS } from '../data/mockData';
import type { CrewMember, Vehicle } from '../types';

const CREW_STATUS = {
  available: { label: 'Available', color: 'text-brand-green', bg: 'bg-green-500/10', dot: 'bg-brand-green' },
  on_job: { label: 'On Job', color: 'text-blue-400', bg: 'bg-blue-500/10', dot: 'bg-blue-400 animate-pulse' },
  off_duty: { label: 'Off Duty', color: 'text-slate-500', bg: 'bg-surface-600', dot: 'bg-slate-600' },
  time_off: { label: 'Time Off', color: 'text-yellow-400', bg: 'bg-yellow-500/10', dot: 'bg-yellow-400' },
};

const VEHICLE_STATUS = {
  available: { label: 'Available', color: 'text-brand-green', bg: 'bg-green-500/10' },
  on_job: { label: 'On Job', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  maintenance: { label: 'Maintenance', color: 'text-red-400', bg: 'bg-red-500/10' },
};

const ROLE_ICONS = {
  driver: '🚛',
  helper: '💪',
  supervisor: '⭐',
};

const VEHICLE_TYPE_LABELS = {
  truck_14: '14 Yard Truck',
  truck_20: '20 Yard Truck',
  dumpster: 'Dumpster',
  pickup: 'Pickup',
};

function CrewCard({ member }: { member: CrewMember }) {
  const sc = CREW_STATUS[member.status];
  const currentJob = member.currentJobId ? mockJobs.find(j => j.id === member.currentJobId) : null;

  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-green/30 to-brand-green/10 border border-brand-green/30 flex items-center justify-center text-white font-black text-lg">
            {member.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className={clsx('absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface-800', sc.dot)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-sm">{member.name}</span>
            <span>{ROLE_ICONS[member.role]}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={clsx('text-xs font-semibold capitalize', sc.color)}>{sc.label}</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-500 text-xs capitalize">{member.role}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-yellow-400 text-xs justify-end">
            <Star size={11} fill="currentColor" />
            <span className="font-bold">{member.rating}</span>
          </div>
          <div className="text-slate-500 text-xs mt-0.5">{member.completedJobs} jobs</div>
        </div>
      </div>

      {currentJob && (
        <div className="mt-3 p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <div className="flex items-center gap-1.5 text-blue-400 text-xs">
            <Navigation size={11} />
            <span className="font-semibold">On Job:</span>
            <span className="text-slate-300">{currentJob.customerName}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-500 text-xs mt-0.5 ml-5">
            <MapPin size={9} />{currentJob.city}
            <Clock size={9} className="ml-2" />{currentJob.scheduledTime}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mt-3">
        <a href={`tel:${member.phone}`} className="btn-secondary flex-1 justify-center text-xs py-1.5 gap-1">
          <Phone size={12} /> {member.phone}
        </a>
        {member.status === 'available' && (
          <button className="btn-primary flex-1 justify-center text-xs py-1.5 gap-1">
            <Zap size={12} /> Dispatch
          </button>
        )}
      </div>
    </div>
  );
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const sc = VEHICLE_STATUS[vehicle.status];
  const currentJob = vehicle.currentJobId ? mockJobs.find(j => j.id === vehicle.currentJobId) : null;

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', sc.bg)}>
            <Truck size={22} className={sc.color} />
          </div>
          <div>
            <div className="text-white font-bold text-sm">{vehicle.name}</div>
            <div className="text-slate-500 text-xs">{VEHICLE_TYPE_LABELS[vehicle.type]}</div>
            <div className="text-slate-600 text-xs font-mono">{vehicle.licensePlate}</div>
          </div>
        </div>
        <div className={clsx('text-xs font-semibold px-2 py-1 rounded-full', sc.bg, sc.color)}>
          {sc.label}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1 text-slate-500">
          <Activity size={11} />
          <span>Capacity: {vehicle.capacity}</span>
        </div>
      </div>

      {currentJob && (
        <div className="mt-2 p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <div className="flex items-center gap-1.5 text-blue-400 text-xs">
            <Navigation size={11} />
            <span className="font-semibold">{currentJob.jobNumber}</span>
            <span className="text-slate-400">· {currentJob.customerName}</span>
          </div>
          <div className="text-slate-500 text-xs mt-0.5 ml-5">{currentJob.city}</div>
        </div>
      )}
    </div>
  );
}

export default function Dispatch() {
  const [tab, setTab] = useState<'crew' | 'vehicles' | 'schedule'>('crew');

  const availableCrew = mockCrew.filter(c => c.status === 'available').length;
  const onJobCrew = mockCrew.filter(c => c.status === 'on_job').length;
  const availableVehicles = mockVehicles.filter(v => v.status === 'available').length;
  const todayJobs = mockJobs.filter(j => j.scheduledDate === '2026-03-24' && j.status !== 'cancelled');

  return (
    <div className="space-y-5">
      {/* Status overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <DispatchStat icon={User} label="Available Crew" value={`${availableCrew} / ${mockCrew.length}`} sub="Ready to dispatch" color="green" />
        <DispatchStat icon={Activity} label="On Job Now" value={onJobCrew.toString()} sub="Active right now" color="blue" />
        <DispatchStat icon={Truck} label="Available Trucks" value={`${availableVehicles} / ${mockVehicles.length}`} sub="Ready to roll" color="green" />
        <DispatchStat icon={Calendar} label="Today's Jobs" value={todayJobs.length.toString()} sub="Scheduled for today" color="yellow" />
      </div>

      {/* Live dispatch alert */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/25 rounded-xl flex items-center gap-3">
        <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse shrink-0" />
        <div>
          <span className="text-blue-400 font-bold text-sm">Live: </span>
          <span className="text-slate-300 text-sm">Marcus Johnson + Diego Ramirez are on Job JK-2026-0089 at Encino, CA — In Progress</span>
        </div>
        <button className="ml-auto btn-secondary text-xs py-1.5 whitespace-nowrap gap-1">
          <Navigation size={12} /> Track
        </button>
      </div>

      {/* Tabs */}
      <div className="flex rounded-lg overflow-hidden border border-surface-500 w-fit">
        {[{id: 'crew', label: '👷 Crew'}, {id: 'vehicles', label: '🚛 Vehicles'}, {id: 'schedule', label: '📅 Schedule'}].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            className={clsx('px-5 py-2.5 text-sm font-semibold transition-colors', tab === t.id ? 'bg-brand-green text-white' : 'bg-surface-700 text-slate-400 hover:text-white')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Crew tab */}
      {tab === 'crew' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title">Crew Members</h3>
            <button className="btn-primary">
              <Plus size={15} /> Add Crew
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockCrew.map(member => <CrewCard key={member.id} member={member} />)}
          </div>

          {/* Crew performance */}
          <div className="card p-5 mt-4">
            <h4 className="section-title mb-4">Crew Performance — March</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-600">
                    <th className="text-left text-slate-500 text-xs font-semibold py-2 uppercase">Name</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Jobs</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Rating</th>
                    <th className="text-right text-slate-500 text-xs font-semibold py-2 uppercase">Since</th>
                    <th className="text-left text-slate-500 text-xs font-semibold py-2 uppercase pl-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-600">
                  {[...mockCrew].sort((a, b) => b.completedJobs - a.completedJobs).map(member => {
                    const sc = CREW_STATUS[member.status];
                    return (
                      <tr key={member.id} className="hover:bg-surface-700/50">
                        <td className="py-2.5">
                          <div className="flex items-center gap-2">
                            <span>{ROLE_ICONS[member.role]}</span>
                            <span className="text-white font-semibold">{member.name}</span>
                            <span className="text-slate-600 text-xs capitalize">({member.role})</span>
                          </div>
                        </td>
                        <td className="py-2.5 text-right text-slate-300 font-bold">{member.completedJobs}</td>
                        <td className="py-2.5 text-right">
                          <span className="text-yellow-400 font-bold">⭐ {member.rating}</span>
                        </td>
                        <td className="py-2.5 text-right text-slate-500">{member.hireDate}</td>
                        <td className="py-2.5 pl-4">
                          <span className={clsx('text-xs font-semibold', sc.color)}>{sc.label}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Vehicles tab */}
      {tab === 'vehicles' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-title">Fleet</h3>
            <button className="btn-primary">
              <Plus size={15} /> Add Vehicle
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {mockVehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>

          <div className="card p-5 mt-4">
            <h4 className="section-title mb-3">Fleet Health</h4>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-brand-green/10 border border-brand-green/20 rounded-lg">
                <div className="text-brand-green font-black text-xl">{availableVehicles}</div>
                <div className="text-slate-400 text-xs">Available</div>
              </div>
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="text-blue-400 font-black text-xl">{mockVehicles.filter(v => v.status === 'on_job').length}</div>
                <div className="text-slate-400 text-xs">On Job</div>
              </div>
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <div className="text-red-400 font-black text-xl">{mockVehicles.filter(v => v.status === 'maintenance').length}</div>
                <div className="text-slate-400 text-xs">Maintenance</div>
              </div>
            </div>
            <div className="mt-3 p-3 bg-surface-700 rounded-lg">
              <p className="text-slate-400 text-xs">
                <strong className="text-white">Scaling Note:</strong> At current job volume growth (+22% MoM), consider adding a 5th vehicle by Q3.
                A second 20-yard truck would allow 2 simultaneous large commercial jobs.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Schedule tab */}
      {tab === 'schedule' && (
        <div className="space-y-4">
          <h3 className="section-title">Today's Dispatch Schedule — March 24, 2026</h3>
          {todayJobs.map(job => {
            const crew = mockCrew.filter(c => job.crewIds.includes(c.id));
            const vehicle = mockVehicles.find(v => v.id === job.vehicleId);
            return (
              <div key={job.id} className="card p-4">
                <div className="flex items-start gap-4">
                  <div className="text-center shrink-0 w-14">
                    <div className="text-white font-black text-sm">{job.scheduledTime}</div>
                    <div className="text-slate-600 text-xs">~{job.estimatedDuration}h</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold">{job.customerName}</span>
                      <span className="text-slate-500 text-xs font-mono">{job.jobNumber}</span>
                      {job.status === 'in_progress' && (
                        <span className="badge-blue">In Progress</span>
                      )}
                      {job.status === 'scheduled' && (
                        <span className="badge-yellow">Scheduled</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-xs mt-1">
                      <MapPin size={10} />{job.address}, {job.city}
                    </div>
                    <div className="text-slate-500 text-xs mt-0.5">{SERVICE_LABELS[job.serviceType]}</div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1.5">
                        {crew.map(c => (
                          <div key={c.id} className="flex items-center gap-1 bg-surface-700 rounded-full px-2 py-0.5 text-xs">
                            <span className="text-brand-green font-semibold">{c.name.split(' ')[0]}</span>
                            <span className="text-slate-600">({c.role})</span>
                          </div>
                        ))}
                      </div>
                      {vehicle && (
                        <div className="flex items-center gap-1 bg-surface-700 rounded-full px-2 py-0.5 text-xs text-blue-400">
                          <Truck size={10} /> {vehicle.name}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-brand-green font-black">${job.estimatedValue.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Dispatch optimizer tip */}
          <div className="card p-4 border-yellow-500/20 bg-yellow-500/5">
            <div className="flex items-start gap-3">
              <AlertTriangle size={16} className="text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-yellow-400 font-semibold text-sm">Route Optimization Opportunity</p>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                  The Encino job (morning) and the BrightSpace office cleanout (March 26) are both in the
                  Western LA corridor. Consider routing the same crew to minimize drive time and fuel cost.
                  Estimated 45 min saved, ~$35 fuel savings.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DispatchStat({ icon: Icon, label, value, sub, color }: any) {
  const colors: Record<string, string> = { green: 'text-brand-green bg-green-500/10', blue: 'text-blue-400 bg-blue-500/10', yellow: 'text-yellow-400 bg-yellow-500/10' };
  const [tc, bg] = (colors[color] || 'text-slate-300 bg-surface-600').split(' ');
  return (
    <div className="card p-4 flex items-center gap-3">
      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', bg)}>
        <Icon size={18} className={tc} />
      </div>
      <div>
        <div className={clsx('font-black text-xl', tc)}>{value}</div>
        <div className="text-white text-xs font-semibold">{label}</div>
        <div className="text-slate-500 text-xs">{sub}</div>
      </div>
    </div>
  );
}
