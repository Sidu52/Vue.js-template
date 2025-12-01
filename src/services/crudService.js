/**
 * Generic CRUD service wrapper using apiClient.
 * Use for endpoints like /users, /posts etc.
 */

import apiClient from './api'

export const CrudService = (resource) => ({
  list(params) { return apiClient.get(resource, { params }) },
  get(id) { return apiClient.get(`${resource}/${id}`) },
  create(data) { return apiClient.post(resource, data) },
  update(id, data) { return apiClient.put(`${resource}/${id}`, data) },
  patch(id, data) { return apiClient.patch(`${resource}/${id}`, data) },
  remove(id) { return apiClient.delete(`${resource}/${id}`) }
})
