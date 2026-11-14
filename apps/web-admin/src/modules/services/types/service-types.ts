import type { FormFailure, ServiceResponse } from '@/shared/types';

export type ServiceKind = ServiceResponse['kind'];

export type PricingUnit = ServiceResponse['unit'];

export type ServiceFormValues = {
  name: string;
  kind: ServiceKind;
  priceUah: string;
  unit: PricingUnit;
};

export type ServiceFieldName = keyof ServiceFormValues;

export type ServiceFormFailure = FormFailure<ServiceFieldName>;

export type ServiceEditorState =
  { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; service: ServiceResponse };
