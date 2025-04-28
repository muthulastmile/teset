import { BaseEntity, Status } from './common';

export interface ServiceFeature {
  id: string;
  name: string;
  description?: string;
}

export interface Service extends BaseEntity {
  title: string;
  description: string;
  image: string;
  categories: string[];
  features: string[];
  status: Status;
  templateKey?: string;
}
