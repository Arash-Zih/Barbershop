import { useState } from 'react';
import { motion } from 'motion/react';
import PageLayout from './PageLayout';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { MessageSquare, Users, Send, Clock, CheckCircle2, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const recipientGroups = [
  { id: 'all', name: 'All Clients', count: 1247 },
  { id: 'vip', name: 'VIP Members', count: 186 },
  { id: 'inactive', name: 'Inactive (30+ days)', count: 342 },
  { id: 'upcoming', name: 'Upcoming Appointments', count: 89 },
  { id: 'birthdays', name: 'Birthday This Month', count: 24 },
];

const messageTemplates = [
  {
    id: 'reminder',
    name: 'Appointment Reminder',
    message: 'Hey {name}! Your appointment is tomorrow at {time}. Looking forward to seeing you! Reply CONFIRM to verify.',
  },
  {
    id: 'promotion',
    name: 'Promotional Offer',
    message: '🔥 Special Offer! Get 20% off your next visit this week only. Book now at {website}. Reply BOOK to schedule.',
  },
  {
    id: 'birthday',
    name: 'Birthday Greeting',
    message: 'Happy Birthday {name}! 🎉 Celebrate with us - enjoy a FREE beard trim with any haircut this month!',
  },
  {
    id: 'followup',
    name: 'Follow-up',
    message: 'Thanks for visiting us {name}! We hope you loved your new look. Book your next appointment at {website}.',
  },
];

export default function SMSPage() {
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [message, setMessage] = useState('');
  const [scheduledTime, setScheduledTime] = useState('now');
  const [isSent, setIsSent] = useState(false);

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = messageTemplates.find(t => t.id === templateId);
    if (template) {
      setMessage(template.message);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGroup || !message) {
      toast.error('Please select a group and enter a message');
      return;
    }
    setIsSent(true);
    toast.success('Messages sent successfully!');
  };

  const recipientCount = recipientGroups.find(g => g.id === selectedGroup)?.count || 0;
  const estimatedCost = (recipientCount * 0.015).toFixed(2);

  if (isSent) {
    return (
      <PageLayout title="Campaign Sent" icon="✅">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-12 backdrop-blur-md text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <CheckCircle2 className="w-24 h-24 mx-auto text-amber-500 mb-6" />
            </motion.div>

            <h2 className="text-amber-500 mb-4">Campaign Sent Successfully!</h2>
            <p className="text-gray-300 mb-8">
              Your message has been delivered to {recipientCount} recipients
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <motion.div
                className="bg-black/40 rounded-lg p-6 border border-amber-500/20"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Send className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <p className="text-white text-2xl mb-1">{recipientCount}</p>
                <p className="text-gray-400 text-sm">Sent</p>
              </motion.div>

              <motion.div
                className="bg-black/40 rounded-lg p-6 border border-amber-500/20"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <TrendingUp className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <p className="text-white text-2xl mb-1">94%</p>
                <p className="text-gray-400 text-sm">Delivery Rate</p>
              </motion.div>

              <motion.div
                className="bg-black/40 rounded-lg p-6 border border-amber-500/20"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Clock className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <p className="text-white text-2xl mb-1">2m</p>
                <p className="text-gray-400 text-sm">Avg. Response</p>
              </motion.div>
            </div>

            {/* Message Preview */}
            <div className="bg-black/40 rounded-lg p-6 border border-amber-500/20 text-left mb-8">
              <p className="text-gray-400 text-sm mb-2">Message Sent:</p>
              <p className="text-white">{message}</p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => setIsSent(false)}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black"
              >
                Send Another Campaign
              </Button>
              <Button
                variant="outline"
                className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10"
              >
                View Analytics
              </Button>
            </div>
          </Card>
        </motion.div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Bulk SMS Marketing" icon="📱">
      <form onSubmit={handleSend} className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Recipients & Templates */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Recipient Selection */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Select Recipients</h3>
              </div>
              <div className="space-y-3">
                {recipientGroups.map((group) => (
                  <motion.div
                    key={group.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedGroup === group.id
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-amber-500/20 hover:border-amber-500/50 bg-black/20'
                    }`}
                    onClick={() => setSelectedGroup(group.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-white">{group.name}</p>
                      <Badge className="bg-amber-500/20 text-amber-500 border border-amber-500/30">
                        {group.count.toLocaleString()}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Message Templates */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Message Templates</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {messageTemplates.map((template) => (
                  <motion.button
                    key={template.id}
                    type="button"
                    className={`p-4 rounded-lg border text-left transition-all ${
                      selectedTemplate === template.id
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-amber-500/20 hover:border-amber-500/50 bg-black/20'
                    }`}
                    onClick={() => handleTemplateSelect(template.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <p className="text-white text-sm">{template.name}</p>
                  </motion.button>
                ))}
              </div>
            </Card>

            {/* Message Composer */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Compose Message</h3>
              </div>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 min-h-[150px]"
                placeholder="Type your message here... Use {name}, {time}, {website} for personalization"
              />
              <div className="flex justify-between items-center mt-2">
                <p className="text-gray-400 text-sm">
                  {message.length} / 160 characters
                </p>
                <p className="text-amber-500 text-sm">
                  {Math.ceil(message.length / 160)} SMS credit(s)
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Settings & Summary */}
          <motion.div
            className="space-y-6"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Schedule */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Schedule</h3>
              </div>
              <Select value={scheduledTime} onValueChange={setScheduledTime}>
                <SelectTrigger className="bg-black/40 border-amber-500/30 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-amber-500/30">
                  <SelectItem value="now" className="text-white hover:bg-amber-500/20">
                    Send Now
                  </SelectItem>
                  <SelectItem value="1hour" className="text-white hover:bg-amber-500/20">
                    In 1 Hour
                  </SelectItem>
                  <SelectItem value="tomorrow" className="text-white hover:bg-amber-500/20">
                    Tomorrow 9:00 AM
                  </SelectItem>
                  <SelectItem value="custom" className="text-white hover:bg-amber-500/20">
                    Custom Time
                  </SelectItem>
                </SelectContent>
              </Select>
            </Card>

            {/* Campaign Summary */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <h3 className="text-amber-500 mb-4">Campaign Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-amber-500/20 pb-3">
                  <span className="text-gray-400">Recipients:</span>
                  <span className="text-white">{recipientCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-amber-500/20 pb-3">
                  <span className="text-gray-400">Credits per SMS:</span>
                  <span className="text-white">{Math.ceil(message.length / 160)}</span>
                </div>
                <div className="flex justify-between border-b border-amber-500/20 pb-3">
                  <span className="text-gray-400">Est. Cost:</span>
                  <span className="text-amber-500">${estimatedCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery Time:</span>
                  <span className="text-white">~2 minutes</span>
                </div>
              </div>
            </Card>

            {/* Personalization Tips */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <h3 className="text-amber-500 mb-3 text-sm">Personalization Tags</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <code className="bg-black/40 px-2 py-1 rounded text-amber-500 text-xs">
                    {'{name}'}
                  </code>
                  <span className="text-gray-400">Client's name</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="bg-black/40 px-2 py-1 rounded text-amber-500 text-xs">
                    {'{time}'}
                  </code>
                  <span className="text-gray-400">Appointment time</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="bg-black/40 px-2 py-1 rounded text-amber-500 text-xs">
                    {'{website}'}
                  </code>
                  <span className="text-gray-400">Your website</span>
                </div>
              </div>
            </Card>

            {/* Send Button */}
            <Button
              type="submit"
              disabled={!selectedGroup || !message}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black py-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/30"
            >
              <Send className="w-5 h-5 mr-2" />
              Send Campaign
            </Button>
          </motion.div>
        </div>
      </form>
    </PageLayout>
  );
}
