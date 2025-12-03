// @ts-nocheck
// Manual mock for axios (test-only file, type checking disabled)
const mockPost = jest.fn();
const mockGet = jest.fn();
const mockPut = jest.fn();
const mockDelete = jest.fn();
const mockPatch = jest.fn();

const mockAxiosInstance = {
  post: mockPost,
  get: mockGet,
  put: mockPut,
  delete: mockDelete,
  patch: mockPatch,
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  },
};

const mockCreate = jest.fn(() => mockAxiosInstance);

export default {
  create: mockCreate,
  post: mockPost,
  get: mockGet,
  put: mockPut,
  delete: mockDelete,
  patch: mockPatch,
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  },
};

export { mockPost, mockGet, mockPut, mockDelete, mockPatch, mockCreate, mockAxiosInstance };

