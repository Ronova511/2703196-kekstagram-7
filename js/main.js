import { getData } from './api.js';
import { showDataError } from './messages.js';
import { initFilters } from './filters.js';
import './form.js';

getData()
  .then(initFilters)
  .catch(showDataError);
