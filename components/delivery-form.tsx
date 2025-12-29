"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface DeliveryFormProps {
  onAddressChange: (address: string) => void
}

export function DeliveryForm({ onAddressChange }: DeliveryFormProps) {
  const { state: authState } = useAuth()
  const [deliveryDetails, setDeliveryDetails] = useState({
    address: authState.user?.address || "",
    instructions: "",
    phone: authState.user?.phone || "",
  })

  const handleAddressChange = (address: string) => {
    setDeliveryDetails({ ...deliveryDetails, address })
    onAddressChange(address)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Delivery Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="delivery-address">Delivery Address</Label>
          <Textarea
            id="delivery-address"
            placeholder="Enter your full delivery address..."
            value={deliveryDetails.address}
            onChange={(e) => handleAddressChange(e.target.value)}
            required
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={deliveryDetails.phone}
            onChange={(e) => setDeliveryDetails({ ...deliveryDetails, phone: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="instructions">Delivery Instructions (Optional)</Label>
          <Textarea
            id="instructions"
            placeholder="e.g., Ring doorbell, Leave at door, etc."
            value={deliveryDetails.instructions}
            onChange={(e) => setDeliveryDetails({ ...deliveryDetails, instructions: e.target.value })}
            rows={2}
          />
        </div>

        <div className="p-3 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Estimated delivery time:</strong> 25-35 minutes
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
