import { useState } from 'react';
import { motion } from 'motion/react';
import PageLayout from './PageLayout';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Mail, Lock, User, Phone, Calendar, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export default function LoginPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    setIsLoggedIn(true);
    toast.success('Welcome back!');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName || !signupEmail || !signupPhone || !signupPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    setIsLoggedIn(true);
    toast.success('Account created successfully!');
  };

  if (isLoggedIn) {
    return (
      <PageLayout title="My Account" icon="👤">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-8 backdrop-blur-md">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-amber-500/20">
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
              >
                <User className="w-10 h-10 text-black" />
              </motion.div>
              <div>
                <h2 className="text-amber-500">John Doe</h2>
                <p className="text-gray-400">Member since Nov 2024</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Account Stats */}
              <motion.div
                className="bg-black/40 rounded-lg p-6 border border-amber-500/20"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  <h3 className="text-amber-500">Upcoming Appointments</h3>
                </div>
                <p className="text-white text-3xl mb-2">2</p>
                <p className="text-gray-400 text-sm">Next: Nov 8, 2:00 PM</p>
              </motion.div>

              <motion.div
                className="bg-black/40 rounded-lg p-6 border border-amber-500/20"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-5 h-5 text-amber-500" />
                  <h3 className="text-amber-500">Total Visits</h3>
                </div>
                <p className="text-white text-3xl mb-2">24</p>
                <p className="text-gray-400 text-sm">Loyalty Points: 480</p>
              </motion.div>
            </div>

            {/* Recent Appointments */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-amber-500 mb-4">Recent Appointments</h3>
              <div className="space-y-3">
                {[
                  { date: 'Nov 1, 2024', service: 'Classic Cut', barber: 'John Martinez', price: '$45' },
                  { date: 'Oct 15, 2024', service: 'Fade & Beard', barber: 'David Williams', price: '$70' },
                  { date: 'Sep 28, 2024', service: 'Deluxe Package', barber: 'Alex Rodriguez', price: '$95' },
                ].map((appointment, index) => (
                  <motion.div
                    key={index}
                    className="bg-black/40 rounded-lg p-4 border border-amber-500/20 flex justify-between items-center"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <div>
                      <p className="text-white">{appointment.service}</p>
                      <p className="text-gray-400 text-sm">{appointment.date} • {appointment.barber}</p>
                    </div>
                    <p className="text-amber-500">{appointment.price}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="mt-8 pt-6 border-t border-amber-500/20 flex gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <Button
                onClick={() => setIsLoggedIn(false)}
                variant="outline"
                className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10"
              >
                Logout
              </Button>
              <Button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black">
                Edit Profile
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Client Portal" icon="🚪">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 backdrop-blur-md overflow-hidden">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-black/40 p-1 m-4 mb-0">
                <TabsTrigger
                  value="login"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-amber-600 data-[state=active]:text-black text-amber-500"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-amber-600 data-[state=active]:text-black text-amber-500"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>

              {/* Login Form */}
              <TabsContent value="login" className="p-6">
                <form onSubmit={handleLogin} className="space-y-6">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Label htmlFor="email" className="text-gray-300 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-500" />
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="your@email.com"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Label htmlFor="password" className="text-gray-300 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-amber-500" />
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="••••••••"
                    />
                  </motion.div>

                  <motion.div
                    className="flex items-center justify-between"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <a href="#" className="text-amber-500 text-sm hover:text-amber-400">
                      Forgot password?
                    </a>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black"
                    >
                      Sign In
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>

              {/* Signup Form */}
              <TabsContent value="signup" className="p-6">
                <form onSubmit={handleSignup} className="space-y-4">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Label htmlFor="signup-name" className="text-gray-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-500" />
                      Full Name
                    </Label>
                    <Input
                      id="signup-name"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Label htmlFor="signup-email" className="text-gray-300 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-500" />
                      Email
                    </Label>
                    <Input
                      id="signup-email"
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="your@email.com"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Label htmlFor="signup-phone" className="text-gray-300 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-amber-500" />
                      Phone Number
                    </Label>
                    <Input
                      id="signup-phone"
                      type="tel"
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="(555) 123-4567"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Label htmlFor="signup-password" className="text-gray-300 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-amber-500" />
                      Password
                    </Label>
                    <Input
                      id="signup-password"
                      type="password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-2"
                      placeholder="••••••••"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black"
                    >
                      Create Account
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>
      </div>
    </PageLayout>
  );
}
