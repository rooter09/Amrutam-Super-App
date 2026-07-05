import {useMemo} from 'react';

import {createConsultationRepository} from '../repository/ConsultationRepository';
import type {IConsultationRepository} from '../repository/IConsultationRepository';

export function useConsultationRepository(): IConsultationRepository {
  return useMemo(() => createConsultationRepository(), []);
}
