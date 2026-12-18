/**
 * Frontend data-access boundary.
 *
 * Every page/component talks to these functions (all async) instead of importing
 * JSON directly. Replace the mock implementations with HTTP calls to Spring Boot
 * while keeping the same shapes — see README for the contract.
 */
import * as taxonomyApi from './taxonomy'
import * as articlesApi from './articles'
import * as authApi from './auth'
import * as favoritesApi from './favorites'
import * as submissionsApi from './submissions'
import * as subscriptionsApi from './subscriptions'
import { resetMockData } from './mockStore'

export const getTaxonomy = () => taxonomyApi.taxonomy()
export const getCategoryTree = () => articlesApi.categoryTree()
export const getCategoryInfo = (slug) => articlesApi.categoryInfo(slug)
export const getArticles = (params) => articlesApi.getArticles(params)
export const getLatestArticles = (params) => articlesApi.getLatestArticles(params)
export const getTopics = () => articlesApi.getTopics()
export const getTopicInfo = (slug) => articlesApi.getTopicInfo(slug)
export const getTopicArticles = (params) => articlesApi.getTopicArticles(params)
export const getUserProfile = (userId) => articlesApi.getUserProfile(userId)
export const getSearchFacets = () => articlesApi.getSearchFacets()
export const searchArticles = (params) => articlesApi.searchArticles(params)
export const getRecentSearches = () => articlesApi.getRecentSearches()
export const addRecentSearch = (keyword) => articlesApi.addRecentSearch(keyword)
export const clearRecentSearches = () => articlesApi.clearRecentSearches()

export const auth = {
  sendCode: authApi.sendCode,
  login: authApi.login,
  register: authApi.register,
  logout: authApi.logout,
  me: authApi.me,
}

export const profile = {
  update: authApi.updateProfile,
}

export const favorites = {
  list: favoritesApi.list,
  ids: favoritesApi.ids,
  toggle: favoritesApi.toggle,
}

export const submissions = {
  create: submissionsApi.create,
  listMine: submissionsApi.listMine,
  listAll: submissionsApi.listAll,
  review: submissionsApi.review,
  reviewBatch: submissionsApi.reviewBatch,
  withdraw: submissionsApi.withdraw,
  STATUS: submissionsApi.SUBMISSION_STATUS,
}

export const subscriptions = {
  get: subscriptionsApi.get,
  save: subscriptionsApi.save,
}

export const dev = {
  resetMockData,
}

export const search = {
  searchArticles,
  getFacets: getSearchFacets,
  recent: getRecentSearches,
  addRecent: addRecentSearch,
  clearRecent: clearRecentSearches,
}

/** Single object for callers that prefer `api.getArticles(...)` style. */
export const api = {
  getTaxonomy,
  getCategoryTree,
  getCategoryInfo,
  getArticles,
  getLatestArticles,
  getTopics,
  getTopicInfo,
  getTopicArticles,
  getUserProfile,
  getSearchFacets,
  searchArticles,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
  auth,
  profile,
  favorites,
  submissions,
  subscriptions,
  search,
  dev,
}

export { taxonomyApi, articlesApi, favoritesApi, submissionsApi, subscriptionsApi }
