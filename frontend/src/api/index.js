/**
 * Frontend data-access boundary.
 *
 * Every page/component talks to these functions (all async except local recent
 * searches) instead of importing JSON directly. The default is the real Spring
 * Boot backend over `/api`; set `VITE_USE_MOCK=true` at build/dev time to use
 * the in-browser mock implementation (localStorage) without a backend.
 */
import * as taxonomyApi from './taxonomy'
import * as articlesApi from './articles'
import * as authApi from './auth'
import * as favoritesApi from './favorites'
import * as submissionsApi from './submissions'
import * as subscriptionsApi from './subscriptions'
import { resetMockData } from './mockStore'
import * as http from './http'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export const getTaxonomy = () =>
  useMock ? taxonomyApi.taxonomy() : http.getTaxonomy()
export const getCategoryTree = () =>
  useMock ? articlesApi.categoryTree() : http.getCategoryTree()
export const getCategoryInfo = (slug) =>
  useMock ? articlesApi.categoryInfo(slug) : http.getCategoryInfo(slug)
export const getArticles = (params) =>
  useMock ? articlesApi.getArticles(params) : http.getArticles(params)
export const getLatestArticles = (params) =>
  useMock ? articlesApi.getLatestArticles(params) : http.getLatestArticles(params)
export const getTopics = () =>
  useMock ? articlesApi.getTopics() : http.getTopics()
export const getTopicInfo = (slug) =>
  useMock ? articlesApi.getTopicInfo(slug) : http.getTopicInfo(slug)
export const getTopicArticles = (params) =>
  useMock ? articlesApi.getTopicArticles(params) : http.getTopicArticles(params)
export const getUserProfile = (userId) =>
  useMock ? articlesApi.getUserProfile(userId) : http.getUserProfile(userId)
export const getSearchFacets = () =>
  useMock ? articlesApi.getSearchFacets() : http.getSearchFacets()
export const searchArticles = (params) =>
  useMock ? articlesApi.searchArticles(params) : http.searchArticles(params)
export const getRecentSearches = () =>
  useMock ? articlesApi.getRecentSearches() : http.getRecentSearches()
export const addRecentSearch = (keyword) =>
  useMock ? articlesApi.addRecentSearch(keyword) : http.addRecentSearch(keyword)
export const clearRecentSearches = () =>
  useMock ? articlesApi.clearRecentSearches() : http.clearRecentSearches()

export const auth = {
  sendCode: (payload) =>
    useMock ? authApi.sendCode(payload) : http.auth.sendCode(payload),
  login: (payload) =>
    useMock ? authApi.login(payload) : http.auth.login(payload),
  register: (payload) =>
    useMock ? authApi.register(payload) : http.auth.register(payload),
  logout: () => (useMock ? authApi.logout() : http.auth.logout()),
  me: () => (useMock ? authApi.me() : http.auth.me()),
}

export const profile = {
  update: (payload) =>
    useMock ? authApi.updateProfile(payload) : http.profile.update(payload),
}

export const favorites = {
  list: () => (useMock ? favoritesApi.list() : http.favorites.list()),
  ids: () => (useMock ? favoritesApi.ids() : http.favorites.ids()),
  toggle: (articleId) =>
    useMock ? favoritesApi.toggle(articleId) : http.favorites.toggle(articleId),
}

export const submissions = {
  create: (payload) =>
    useMock ? submissionsApi.create(payload) : http.submissions.create(payload),
  listMine: () =>
    useMock ? submissionsApi.listMine() : http.submissions.listMine(),
  listAll: (params) =>
    useMock ? submissionsApi.listAll(params) : http.submissions.listAll(params),
  review: (payload) =>
    useMock ? submissionsApi.review(payload) : http.submissions.review(payload),
  reviewBatch: (payload) =>
    useMock ? submissionsApi.reviewBatch(payload) : http.submissions.reviewBatch(payload),
  withdraw: (id) =>
    useMock ? submissionsApi.withdraw(id) : http.submissions.withdraw(id),
  STATUS: submissionsApi.SUBMISSION_STATUS,
}

export const subscriptions = {
  get: () => (useMock ? subscriptionsApi.get() : http.subscriptions.get()),
  save: (payload) =>
    useMock ? subscriptionsApi.save(payload) : http.subscriptions.save(payload),
}

/** Site-wide editable text overrides and edit logs (admin backend only). */
export const siteTexts = http.siteTexts

/** Admin category management and batch resource deletion/restoration. */
export const adminCategories = http.adminCategories
export const adminArticles = http.adminArticles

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
  siteTexts,
  adminCategories,
  adminArticles,
  search,
  dev,
}

// Direct module exports are kept for utilities that read static taxonomy data
// (category helper lookups in forms/breadcrumbs).
export { taxonomyApi, articlesApi, favoritesApi, submissionsApi, subscriptionsApi }
