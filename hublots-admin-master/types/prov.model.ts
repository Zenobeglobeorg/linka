import mongoose, { Schema, Document, Model } from 'mongoose';

interface IServiceProvider extends Document {
  first_name: string;
  last_name: string;
  address: string;
  phone_number: string;
  service_category: string;
  service_name: string;
  city: string;
  experience_years: number;
  description: string;
  created_at: Date;
  updated_at: Date;
}

const ServiceProviderSchema: Schema = new Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  address: { type: String, required: true },
  phone_number: { type: String, required: true },
  service_category: { type: String, required: true },
  service_name: { type: String, required: true },
  city: { type: String, required: true },
  experience_years: { type: Number, required: true },
  description: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },    
});


// Use the correct collection name
const ServiceProvider: Model<IServiceProvider> = mongoose.models.ServiceProvider || mongoose.model<IServiceProvider>('ServiceProvider', ServiceProviderSchema, 'service_providers');


export default ServiceProvider;
