import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "../../utils/animations";
import { Phone, MessageCircle, CheckCircle, Clock, AlertCircle, Calendar } from "lucide-react";

const activities = [
  {
    icon: Phone,
    action: "AI Agent called Lead #234",
    result: "Booked ✅",
    time: "2 min ago",
    type: "success",
  },
  {
    icon: MessageCircle,
    action: "WhatsApp Agent replied to Lead #891",
    result: "Qualified",
    time: "5 min ago",
    type: "success",
  },
  {
    icon: Phone,
    action: "AI Agent called Lead #445",
    result: "No Answer",
    time: "8 min ago",
    type: "warning",
  },
  {
    icon: Calendar,
    action: "Meeting scheduled with Lead #112",
    result: "Tomorrow 2PM",
    time: "12 min ago",
    type: "info",
  },
  {
    icon: MessageCircle,
    action: "WhatsApp Agent closed Order #782",
    result: "₹12,400 confirmed",
    time: "18 min ago",
    type: "success",
  },
  {
    icon: Phone,
    action: "AI Agent called Lead #667",
    result: "Callback Requested",
    time: "25 min ago",
    type: "warning",
  },
  {
    icon: CheckCircle,
    action: "Lead #334 converted to customer",
    result: "Deal Closed",
    time: "32 min ago",
    type: "success",
  },
  {
    icon: MessageCircle,
    action: "WhatsApp Agent sent catalog to Lead #921",
    result: "Delivered",
    time: "45 min ago",
    type: "info",
  },
];

const typeStyles = {
  success: "text-green-400 bg-green-400/10 border-green-400/20",
  warning: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  info: "text-blue-400 bg-blue-400/10 border-blue-400/20",
};

export default function ActivityFeed() {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="glass p-5"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-mono font-semibold text-sm">Recent Activity</h3>
          <p className="text-xs text-white/30 mt-1">Real-time agent actions</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-white/30 font-mono">Live</span>
        </div>
      </div>

      <div className="space-y-1 max-h-[400px] overflow-y-auto pr-1">
        {activities.map((activity, i) => {
          const Icon = activity.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-white/40" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white/70 truncate">
                  {activity.action}
                </p>
              </div>
              <span
                className={`text-[10px] font-mono font-semibold px-2 py-1 rounded-md border flex-shrink-0 ${
                  typeStyles[activity.type]
                }`}
              >
                {activity.result}
              </span>
              <span className="text-[10px] text-white/20 font-mono flex-shrink-0 hidden sm:block">
                {activity.time}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
