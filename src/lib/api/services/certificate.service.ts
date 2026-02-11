/**
 * Certificate Service
 * Handles certificate-related API calls
 */

import { API_ENDPOINTS } from '@/config/api.config'
import apiClient from '../client'
import { CertificateResponse } from '@/types/api.types'

export const certificateService = {
  /**
   * Get all user certificates
   */
  async getCertificates(): Promise<CertificateResponse[]> {
    return apiClient.get<CertificateResponse[]>(API_ENDPOINTS.CERTIFICATES.LIST)
  },

  /**
   * Get certificate details
   */
  async getCertificate(certId: number): Promise<CertificateResponse> {
    return apiClient.get<CertificateResponse>(API_ENDPOINTS.CERTIFICATES.DETAIL(certId))
  },
}

export default certificateService
