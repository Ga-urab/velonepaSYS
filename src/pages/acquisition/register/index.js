// "use client";

// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Progress } from "@/components/ui/progress";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { Badge } from "@/components/ui/badge";
// import {
//   Car,
//   Bike,
//   Sparkles,
//   Clock,
//   User,
//   Phone,
//   ArrowLeft,
//   ArrowRight,
//   CheckCircle2,
//   AlertCircle
// } from "lucide-react";
// import { workshops, addDriver } from "@/lib/data";

// export default function RegistrationFlow() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [currentStep, setCurrentStep] = useState(1);
//   const [registrationData, setRegistrationData] = useState({ workshopId: "" });
//   const [workshop, setWorkshop] = useState(null);
//   const [error, setError] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     const workshopId = searchParams.get("workshop");
//     if (workshopId) {
//       const foundWorkshop = workshops.find((w) => w.id === workshopId);
//       if (foundWorkshop) {
//         setWorkshop(foundWorkshop);
//         setRegistrationData((prev) => ({ ...prev, workshopId }));
//       } else {
//         setError("Workshop not found");
//       }
//     } else {
//       setError("No workshop specified");
//     }
//   }, [searchParams]);

//   const handleVehicleTypeSelect = (type) => {
//     setRegistrationData((prev) => ({ ...prev, vehicleType: type }));
//     setCurrentStep(2);
//   };

//   const handleVehicleConditionSelect = (condition) => {
//     setRegistrationData((prev) => ({ ...prev, vehicleCondition: condition }));
//     setCurrentStep(3);
//   };

//   const handlePersonalInfoSubmit = (e) => {
//     e.preventDefault();
//     if (!registrationData.name || !registrationData.phone) {
//       setError("Please fill in all fields");
//       return;
//     }
//     setCurrentStep(4);
//   };

//   const handleFinalSubmit = async () => {
//     setIsSubmitting(true);
//     setError("");

//     try {
//       const newDriver = addDriver({
//         name: registrationData.name,
//         phone: registrationData.phone,
//         vehicleType: registrationData.vehicleType,
//         vehicleCondition: registrationData.vehicleCondition,
//         workshopId: registrationData.workshopId,
//       });

//       console.log("Driver registered successfully:", newDriver);

//       await new Promise((resolve) => setTimeout(resolve, 2000));

//       router.push("/"); // or any page after registration
//     } catch {
//       setError("Registration failed. Please try again.");
//       setIsSubmitting(false);
//     }
//   };

//   const getStepProgress = () => (currentStep / 4) * 100;

//   if (error && !workshop) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center">
//         <Card className="max-w-md mx-auto">
//           <CardHeader className="text-center">
//             <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
//             <CardTitle>Registration Error</CardTitle>
//             <CardDescription>{error}</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Button onClick={() => router.push("/scan")} className="w-full">
//               Back to QR Scanner
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
//       <div className="container mx-auto px-4 py-8">
//         <div className="max-w-lg mx-auto">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Driver Registration</h1>
//             {workshop && (
//               <Badge variant="outline" className="mb-4">
//                 {workshop.name} - {workshop.location}
//               </Badge>
//             )}
//             <Progress value={getStepProgress()} className="w-full" />
//             <p className="text-sm text-gray-600 mt-2">Step {currentStep} of 4</p>
//           </div>

//           {/* Steps 1–4 (Vehicle Type → Vehicle Condition → Personal Info → Review) */}
//           {/* You can keep all your JSX for steps here as in your current code */}
//         </div>
//       </div>
//     </div>
//   );
// }
