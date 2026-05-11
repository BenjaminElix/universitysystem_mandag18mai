import { createClient } from '@sanity/client'

const projectId = 'vwgqjkz0'
const dataset = 'production'
const apiVersion = '2026-04-20' // use current date or a fixed API version
const token = 'skNCyLTc6Ymid0s7gYi7s0PFllrBsN9VgjR1kTfzMhjQ8W9cI2iHBK9OWverfvKUSG8GtHZHGzu4InkJmpLdZvTOingijaFusKA8AQ3Lfkn7hdoWo5t7h5BPmrqRc3XtlDocs8OCFm8qp5ekf6YouwGJdsQ8bxbqc5rF17tLfQV8ehLUDOJH'

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token,
  ignoreBrowserTokenWarning: true,
})

export default sanityClient
