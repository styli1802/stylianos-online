import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const EMBEDDED_LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMTQ1IiBoZWlnaHQ9IjQ0IiB2aWV3Qm94PSIwIDAgMTQ1IDQ0IiBmaWxsPSJub25lIj48cGF0aCBmaWxsPSJ1cmwoI2EpIiBkPSJNNDQgMEgwdjQ0aDQ0eiIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOm11bHRpcGx5Ii8+PHBhdGggZmlsbD0iIzAwMDEwMSIgZD0iTTQ4LjE5IDIwLjQzOHEwIC43MjggMS4xMTkuOTYyLjIwOS4wNTIuNTcyLjEzLjM2My4wNTIuNjI0LjEzLjI4NS4wNTMuNDk0LjEwNCAxLjg3MS41MiAyLjY3OCAxLjUwOC44MzIuOTYyLjgzMiAyLjgwOCAwIDIuMzE0LTEuNTA4IDMuNDU4LTEuNTA3IDEuMTQ0LTMuNzk2IDEuMTQ0LTIuODYgMC00LjA4Mi0xLjM1Mi0xLjE5Ni0xLjM1Mi0xLjExOC0zLjQwNmgzLjk3OHEtLjA1MiAxLjQ1NiAxLjI3NCAxLjQ1Ni41NDYgMCAuODU4LS4yMzRhLjcyLjcyIDAgMCAwIC4zMzgtLjYyNHEwLS40NDItLjI2LS42NS0uMjMzLS4yMzQtLjg4NC0uMzY0YTIwIDIwIDAgMCAxLTIuMTA2LS41NDZxLTIuOTY0LTEuMDE0LTIuOTY0LTQuMjEyIDAtMS45NzYgMS40My0zLjE0NiAxLjQzLTEuMTk2IDMuNjE0LTEuMTk2IDIuMzQgMCAzLjY0IDEuMTE4IDEuMzI2IDEuMDkyIDEuMzUyIDMuNDA2aC0zLjgyMnEtLjA1Mi0xLjM1Mi0xLjI0OC0xLjM1Mi0uNDY4IDAtLjc1NC4yMzRhLjguOCAwIDAgMC0uMjYuNjI0bTExLjgyOC02LjA1OHYyLjIxaDEuODQ2djMuNTFoLTEuODQ2djUuNTM4cTAgLjY3NS4yNi45NjIuMjg1LjI4Ni44ODQuMjg2aC43MDJ2My41MXEtLjY1MS4yNi0yLjEwNi4yNi0xLjk1IDAtMi45MzktLjk2Mi0uOTg4LS45ODgtLjk4OC0yLjgwOFYyMC4xSDU0LjYxdi0zLjUxaDEuMjIydi0yLjIxem05LjM5NyAyMC42N2gtNC4wM2wxLjg5OC01LjMwNC01LjA5Ni0xMy4xNTZoNC42MDJsMi42MjYgNy40NjIgMi42LTcuNDYyaDQuMjY0em0xMS41NzEtMjMuNTU2VjMwLjVINzYuOFYxMS40OTR6bTUuNTggNS4wOTZWMzAuNUg4Mi4zOFYxNi41OXptLS40NjgtMS4yMjJhMi4zNSAyLjM1IDAgMCAxLTEuNjkuNjc2IDIuMzUgMi4zNSAwIDAgMS0xLjY5LS42NzYgMi4zNSAyLjM1IDAgMCAxLS42NzYtMS42OXEwLS45ODguNjc2LTEuNjlhMi4zIDIuMyAwIDAgMSAxLjY5LS43MDJxLjk4OCAwIDEuNjkuNzAydC43MDIgMS42OS0uNzAyIDEuNjltMS40NzIgMTAuNTNxLS4wMjYtMi4wOCAxLjI3NC0zLjMyOHQzLjQ1OC0xLjI0OHExLjUwOSAwIDIuMjg4LjQ5NHYtLjU3MnEwLTEuNTA4LTEuMzUyLTEuNTA4LS42NzYgMC0uOTg4LjM2NC0uMjg1LjMzOC0uMjg2LjgzMkg4OC4wOXEuMDUzLTIuMTU4IDEuMzI2LTMuMzI4IDEuMy0xLjE3IDMuNzk2LTEuMTcgMy4wNDMgMCA0LjI2NCAxLjQzIDEuMjQ4IDEuNDMgMS4yNDggNC4wMDRWMzAuNWgtMy40MzJ2LS43NTRxLTEuMDQuOTEtMi44Ni45MS0yLjEwNiAwLTMuNDg0LTEuMjc0LTEuMzUxLTEuMy0xLjM3OC0zLjQ4NG00LjM2OC0xLjE5NnEtLjQ0Mi40MTYtLjQ0MiAxLjA5MiAwIC42NzUuNDQyIDEuMTE4LjQ2OS40NDIgMS4xNDQuNDQyLjY3NiAwIDEuMTE4LS40NDIuNDY4LS40NDIuNDY4LTEuMTE4IDAtLjcwMS0uNDY4LTEuMTE4LS40NDEtLjQxNi0xLjE0NC0uNDE2LS42NzUgMC0xLjExOC40NDJtMTUuMjc3IDUuNzk4di04LjY1OHEwLS43OC0uMzktMS4yMjItLjM2My0uNDY4LTEuMDkyLS40NjgtLjcwMiAwLTEuMDkyLjQ0MnQtLjM5IDEuMjIyVjMwLjVoLTQuMTg2VjE2LjU5aDQuMTg2di44ODRxMS4xNDUtMS4wNCAyLjgwOC0xLjA0IDIuMjg4IDAgMy4zMDIgMS4zNTIgMS4wNCAxLjM1MiAxLjA0IDMuNTYyVjMwLjV6bTkuMjg0LTYuOTQycTAgMS40ODIuODg0IDIuNDQ0dDIuMjg4Ljk2MnExLjQ1NSAwIDIuMjg4LS45NjIuODU4LS45NjIuODU4LTIuNDQ0dC0uODg0LTIuNDQ0cS0uODg1LS45ODgtMi4yODgtLjk4OC0xLjQ1NiAwLTIuMzE0Ljk2Mi0uODMyLjk2Mi0uODMyIDIuNDdtLTQuMTYuMDI2cTAtMy4wNjcgMi4wNTQtNS4xNDh0NS4yMjYtMi4wOHEzLjM1NCAwIDUuMzU2IDIuMDI4dDIuMDAyIDUuMTIyLTIuMDU0IDUuMTc0cS0yLjAyOSAyLjA1NS01LjI3OCAyLjA1NC0zLjMwMyAwLTUuMzA0LTIuMDI4dC0yLjAwMi01LjEyMm0xOS4yODgtMy4xNDZxMCAuNzI4IDEuMTE4Ljk2Mi4yMDcuMDUyLjU3Mi4xMy4zNjMuMDUyLjYyNC4xMy4yODUuMDUzLjQ5NC4xMDQgMS44NzEuNTIgMi42NzggMS41MDguODMyLjk2Mi44MzIgMi44MDggMCAyLjMxNC0xLjUwOCAzLjQ1OHQtMy43OTYgMS4xNDRxLTIuODYgMC00LjA4Mi0xLjM1Mi0xLjE5Ny0xLjM1Mi0xLjExOC0zLjQwNmgzLjk3OHEtLjA1MiAxLjQ1NiAxLjI3NCAxLjQ1Ni41NDYgMCAuODU4LS4yMzRhLjczLjczIDAgMCAwIC4zMzgtLjYyNHEwLS40NDItLjI2LS42NS0uMjM0LS4yMzQtLjg4NC0uMzY0YTIwIDIwIDAgMCAxLTIuMTA2LS41NDZxLTIuOTY0LTEuMDE0LTIuOTY0LTQuMjEyIDAtMS45NzYgMS40My0zLjE0NiAxLjQzLTEuMTk2IDMuNjE0LTEuMTk2IDIuMzQgMCAzLjY0IDEuMTE4IDEuMzI2IDEuMDkyIDEuMzUyIDMuNDA2aC0zLjgyMnEtLjA1My0xLjM1Mi0xLjI0OC0xLjM1Mi0uNDY4IDAtLjc1NC4yMzQtLjI2LjIzNC0uMjYuNjI0Ii8+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiIHBhdHRlcm5Db250ZW50VW5pdHM9Im9iamVjdEJvdW5kaW5nQm94Ij48dXNlIHhsaW5rOmhyZWY9IiNiIiB0cmFuc2Zvcm09InNjYWxlKC4wMDA4MykiLz48L3BhdHRlcm4+PGltYWdlIHhsaW5rOmhyZWY9ImRhdGE6aW1hZ2UvcG5nO2Jhc2U2NCxpVkJPUncwS0dnb0FBQUFOU1VoRVVnQUFCTEFBQUFTd0NBTUFBQURjLzBQOUFBQUFCbEJNVkVWTWFYRUVDQWZMNkJacUFBQUFBWFJTVGxNQVFPYllaZ0FBQUFsd1NGbHpBQUFMRXdBQUN4TUJBSnFjR0FBQURwWkpSRUZVZU5ydDFMa0J3ekFReEVDeC82YWQycmtEUWp0VHdqMTRIZ0FBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBZ0cvbmw0RUE5NWRLdUlCZ3ExUUxpTVZLdElCVXJFUUxhTlZLczRCVXJqUUxDTlZLc29CU3JqUUxLT1ZLc29CUXJqUUxLT1ZLc29CUXJpUUxDT1ZLc29CUXJpUUxLUFZLc1lCTXJpUUxLUFZLc29CT3JoUUxDUFZLc29CT3JpUUxLUFZLc1lCT3J4UUx5T1JLc29CU3J4UUw2UFJLc29CUXJ4UUx5T1JLc1lCUXJ4UUw2UFJLc29CUXJ4UUw2UFJLc1lCT3J4UUw2UFJLc1lCT3J4UUw2UFJLc29CUXJ4UUw2UFJLc1lCT3J4UUw2UFJLc1lCT3J4UUw2UFJLc1lCT3J4UUw5T29vRnFCWGlnVXNCMHV4UUs4VUM5QXJ3UUoyZTZWWW9GZUtCZWlWWWdIVHdWSXMwQ3ZGQXZSS3NZRGhYaWtXQ0paZ0FYcWxXTUJ3cnhRTDlFcXhBTUVTTEdDNFY0b0ZlcVZZZ0Y0cEZpQllnRjRwRnFCWGlnVnNCa3V4UUs4RUM5QXJ4UUtHZzZWWW9GZUNCZWlWWWdHQ0JlaVZZZ0dDcFZqQVlLOEVDL1JLc1FEQlVpeGd1RmVDQlhxbFdJQmdLUll3M0N2QkFzRlNMRUN2QkFzWURwWmlnVjRKRnFCWGlnVU1CMHV4UUs4RUN4QXN4UUoyZXlWWUlGaUtCZWlWWUFIRHdWSXMwQ3ZCQXZSS3NRREJBdlJLc1FEQkVpelFLOFdDL3o2U2dRaVdZRkg3SU9QUks4VWk5VDdHSkZpQ1JlcDNURXV2Rkl2UzU1aVpZQWtXb2JjeE9MMFNMRXBmWTNxQzVYZ0kvWXdKNnBYVElmUXlwaWhZTG9mUXc1aWtYcmtiUXY5aW1vTGxiQWk5aTRIcWxhT2g4eTFtS2xodWh0Q3pHS3RlT1JsQ3YySzBndVZnNkx5SzRlcVZneUgwS3VZcldNNkZ6cU1Zc1dBNUZ6cC9Zc2g2NVZvSS9ZazVDNVpib2ZNbUpxMVhib1hPbTVpMVlEa1ZPbDlpMm5ybFV1aDhpWGtMbGt1aDh5UW1ybGNPaGRDUG1McGd1Uk02UDJMc2V1Vk02UHlJd1F1V0s2SHpJa2F2VjY2RXpvc1l2bUE1RWpvZll2eDY1VWJvZklnRkNKWWJvZk1nVnFCWFRvVE9oOWlCWUxrUU9nOWlDM3JsUXVnOGlEMElsZ09oOHg4Mm9WZnVnODZEV0lWZ3VROHkvMkVYZXVVKzZQeUhiUWlXODZEekh2YWhWODZEem45WWlDeTVEanJ2WVNFNERqcnZZU080RFRydllTTzREVExmWVNPNERUcnZZU000RFRyZllTTTREVHJ2WVNNNEREcnZZU000RERMZllTTTRERHJ2WVNNNEREcmZZU080Q3pydllTTTRDenJmWVNPNENnVExSaFFMMytFMDljcFZNUHdlTm9KZzBma09HMEd4Nkx5SGpTQllPRTRiRVN5OGgrdlVLeWZCOEh2WUNJSWxXTzdUUWhRTDcrRSs5Y3BCSUZnV2dtRHBsUU8xRVBlQS8zQ2hndVVlbVB3UCswQ3c5TXFGMm9kendJTTRVY0Z5RFF6L2gzMGdXSUxsU0szRE1lQkRIS2xndVFXR0g4UTZFQ3pCY3FXMjRSVHdJczVVc0Z3Q3l4OWlHeWlXWUxsVHkzQUkrQkdIS2xqdWdPVVhzUXdFUzdCY3FsMDRBenlKVTlVclo4RHdrMWdGZ2lWWWJ0VXFIQUcreExIcWxSdGcrVXRzUXJBUUxPZHFFUzRBZitKZTljb0ZzUHduRmlGWUNKYUR0UWY3eDZPNFdMMnlmcFkveFJZRUM3MXlzN1pnK1hnVlI2dFhnc1h5cjlpQllpRllydFlLckI3UHNuMjJJaU5ZckgrTERRZ1dndVZ3TGNEZThTK3JsNnN3Z29WL3FkeXV3QWdXSHFaeXZQb2lXUGlZeXZYS2kyTGhaU0xYcXkyQ2haK3BuSyswQ0JhZXBuTEF5aUpZK0pyS0JRdUxZT0Z0SWljc0s0S0Z4Nmtjc2FvSUZqNm5jc1dpSWxqNG5NZ2RTNHBpNFhjcWR5d29nb1huaVZ5eW5BZ1czcWR5eW1vaVdQaWZ5REZyaVdEaGdTTG5yQ1NDaFJlcTNMT1FDQlorS0hMUk1pSlkrS0xJVFl1SVlPR1BJbGN0SVlLRlQ0cmN0WUFJRm40cGN0bnlJVmg0cHNoeG02OWk0WjBhMTIyMGdvV1BpdHkzc1FvV2ZxcHg0Z1lxV0FoVzQ4cU5VckFRck1haEc2SmdJVmlKWXpjOHdVS3dHZ2R2YW9LRlhnWE8zcVFFQzhHNi8vck5SckFRTEJBc0JBdkJRckJBc0JBc0VDd0VDOEZDc0VDd0VDd1FMTUVDd1VLd1FMRVFMQkFzdlFMQlFyQkFzQkFzRUN6QkFzRkNzRUN3RUN3UUxNRUN3VUt3UUxBUUxCQXN3UUxCUXJCQXNCQXM4TjJDQllLRllJRmdJVmdJRm9JRmdvVmdnV0FoV0FnV2dnV0NoV0NCWUNGWUNCYUNCWUtGWUlGZ0lWZ0lGb0lGZ29WZ2dXQUpGZ2dXZ2dXQ2hXQ0JYZ2tXQ0JhQ0JZS0ZZSUZnQ1JZSUZvSUZnb1ZnZ1dBSkZnZ1dnZ1dDaFdDQllBa1dDQmFDQllLRllDRllDQllJRm9JRmdvVmdJVmdvRmdnV2dnV0NoV0FoV0FnVzZCV0NCWUtGWUNGWUNCWUlGb0lGZ29WZ0lWZ0lGZ2dXZ2dXQ0pWZ2dXQ2dXQ0JhQ0JZSWxXQ0JZQ0Jib0ZZSUZnaVZZSUZnSUZnZ1dnZ1dDSlZnZ1dDZ1dDQmFDQllJbFdDQllDQmJvRllLRllDRllJRmdJRmdnV2dvVmdvVmdnV0FnV0NCYUNoV0FoV0tCWENCWUlGb0tGWUNGWUlGZ29GZ2dXZ29WZ0lWZ2dXQWdXNkJVdUhNRkNzRUN3VUt6N0hzRndCQXZCcXIyQVNRa1dndFU2ZmtNVExBUXJkZmxtSjFnSVZ1bnFqVkN2RUt6U3pSdWtZS0ZZcFlNM1RzRkNzRXJYYnFpQ2haY0szYnJCQ2hZZXFuVG94aXRZK0tiUW1SdXhYdUdaUWxjdUpvS0ZWd3JkdUp3SUZoNHBkT0dDSWxoNG85QjlTNHBnNFlsQzF5MHFnb1VmNmh5M3F1Z1ZYaWgwMjhJaVdIaWd6bVVyaTJEaGYwS0hyUzJDaGZmcG5MVzRDQmErSjNUVjhxSlgrSjNPVVF1TVlPRjFRamN0TVlLRngrbGN0TVlJRmg2bmM5QWlJMWo0bTg0OXE0eGU0VzFDOXl3MGdvV242Vnl6MGdnV25xWnp6RklqV1BpWnppMXJqVjdoWlRxM3JEYUNoWS9wbkxMY0NCWStwblBKZWlOWWVKak9JUXVPWU9GZmpnM29GWUxsakszQXB2RXV3MWNzT29MRjlMZllnV0FoV0c3WUV1d2F6ekovdzhJaldJeitpaTBJRm9MbGhLM0J0dkVwTGxpeDlJclJUN0VId1VLd0hMQkYyRGYreFAwS2xtQ3grU2dXb1ZjSWx2TzFDUnZIbTdoZXhSSXNOdC9FS2dRTHdYSzhWbUhsK0JMSHExaDJ6dWlYMklWZ0lWaE8xeklzSFQvaWRnWEwwaGw5RXNzUUxBVEw1ZHFHdGVORkhLNWdXVHViUDJJYmdvVmdPVnpyc0hkOGlMc1ZMSHRuOUVXc1E3QVFMSGRySHhhUEIzRzJnbVh4akg2SWZRZ1dndVZxN2NQcThTQ3VWckdzbnRFSHNSQzlRckFjcllYWVBSN0UwU3FXM1RQNkh6YWlWeWlXbTdVUXk4ZC9PRm5Gc24wRXkwYjBDc1Z5c2paaSszZ1BGNnRZMXMvU2U5aUlYb0dMdFJMcngzczRXTUd5ZmdUTFNnUUx3WEt3Vm1ML2VBLzNxbGoyajJEWmlXQ2hXTzdWU2h3QXZzTzVLcFlENFBYZllTV0NCWlh2c0JPOWdzcDNXSWxnZ1dEWmlXRGhPMXlyWUxrQVJyL0RUZ1FMTXQ5aEpZSUZsZSt3RTcyQ3luZFlDVjRUd2JJVHZjSjNPRmJCY2dPTXZvZVY2SlVib1BJZE5pSllqb0RNZTFpSVlqa0NLdTloSFlMbENLaThoMjBvbGlzZzh4NldJVmlPZ01wNzJJVml1UUlxNzJFVGl1VUtxTHlIUFFpV002RHlIdGFnV002QXpIdllnbUE1QXlyL1lRZUs1UXlvdkljVkNKWTdvUElmRnFCWURvSE1mNWkvWUxrREtnOWkrb3JsRUtqOGgrRUxsa09nOGlCR3IxZ3VnY3FER0x4Z3VRUXFIMkxzaXVVVXFEeUlxU3VXVTZEeUlHWXVXRzZCeW9lWXVHSzVCU29mWXQ2QzVSaW92SWhwSzVaam9QSWlaaTFZam9ITWp4aTFZamtHSWo5aXpvTGxHcWc4aVNrcmxuT2c4aVJtckZqT2djcVRtTEJndVFjcVgySytpdVVlcUh5SjZRcVdnNkR5Sm1hcldBNkN5SitZcTJLNUNDcC9ZcXFDNVNTb1BJcVpLcGFUSVBJb0JpcFlqb0xLcTVpbVlqa0tJcjlpa29ybEtxajhpamtLbHJNZzhpMW1xRmp1Z3NpN21KOWlPUXdpNzJKNGd1VTBpSHlNdVNtVzJ5RHlNbWFtV0k2RHhzOFlsMkM1RHhwdlkxQ0s1VUpvUEk0UktaWWpvZkE4QmlOWWVzWDFUMlFRaXFWWHdCdUxaWk1nV0lJRktKWmVBYVBGc2tVUUxNRUNGRXV2Z05GaTJTQW9sbDRCaXFWWGdHQUJpcVZYZ0dMcEZUQlVMSHNEeGRJclFMQUVDeGd0bHAyQll1a1ZvRmg2Qld3V3k3WkFzZlFLVUN5OUFqYUxaVTlBcFZpMkJGU0NaVWxBcFZoV0JGU0taVUZBcFZqV0ExU0taVGxBcFZoV0ExU0taVEZBSlZtMkFsU0taU2RBcFZnMkFsU0taUjlBcFZpMkFVU0taUlZBSlZuMkFGU0taUXRBcEZoV0FGU0taUUZBSlZtbUQwU0taZlJBSlZubURrU0taZWhBSlZrbURrU0taZHhBSlZsbURVU1NaYzVBcEZpR0RFU1NaY0JBSkZtR0MwU1NaYkJBSkZtR0NrU1NaYUJBcEZsbUNUU1NaWXhBbzFrR0NEU2FaWFJBbzFtR0JpU2laVmhBb1ZwR0JOemZMVU1CQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUxqRUJ6SzZkWWQ0djBqbkFBQUFBRWxGVGtTdVFtQ0MiIGlkPSJiIiB3aWR0aD0iMTIwMCIgaGVpZ2h0PSIxMjAwIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIi8+PC9kZWZzPjwvc3ZnPgo="

interface FooterLink {
    label: string
    href: string
}

interface PortfolioFooterProps {
    logoImage?: string
    darkMode: boolean
    capabilitiesLabel: string
    capabilities: string[]
    navLinks: FooterLink[]
    copyright: string
    homeHref: string
    style?: React.CSSProperties
}

const DEFAULT_CAPABILITIES = [
    "CRO Strategy",
    "Design Systems",
    "AI & AR",
    "Accessibility",
]

const DEFAULT_LINKS: FooterLink[] = [
    { label: "Work", href: "/#selected-projects" },
    { label: "Experience", href: "/#experience-impact" },
    { label: "About", href: "/about" },
    { label: "London, UK", href: "/contact" },
]

/**
 * Shared site footer with full-width end-to-end brand wordmark.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function PortfolioFooter(props: PortfolioFooterProps) {
    const {
        logoImage,
        darkMode = false,
        capabilitiesLabel = "Core capabilities",
        capabilities = DEFAULT_CAPABILITIES,
        navLinks = DEFAULT_LINKS,
        copyright = "© 2026",
        homeHref = "/",
        style,
    } = props

    const bg = darkMode ? "#0b0b0c" : "#f7f5ee"
    const border = darkMode ? "#2b2d32" : "#e2ddd2"
    const muted = darkMode ? "#a6a39a" : "#5d5b55"
    const ink = darkMode ? "#f4f2ec" : "#161513"
    const logoFilter = darkMode ? "invert(1)" : "none"
    const logoBlend = darkMode ? "screen" : "multiply"
    const src = logoImage || EMBEDDED_LOGO

    return (
        <footer
            style={{
                width: "100%",
                backgroundColor: bg,
                borderTop: `1px solid ${border}`,
                fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                ...style,
            }}
        >
            <div
                style={{
                    maxWidth: 1360,
                    margin: "0 auto",
                    padding: "56px 40px 32px",
                    boxSizing: "border-box",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 24,
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            fontSize: 14,
                            fontWeight: 500,
                            color: muted,
                        }}
                    >
                        {capabilitiesLabel}
                    </p>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            columnGap: 24,
                            rowGap: 8,
                            fontSize: 14,
                            color: muted,
                        }}
                    >
                        {capabilities.map((cap, idx) => (
                            <span key={`${cap}-${idx}`}>{cap}</span>
                        ))}
                    </div>
                </div>

                <div style={{ marginTop: 48, width: "100%" }}>
                    <a
                        href={homeHref || "/"}
                        aria-label="Go to homepage"
                        style={{ display: "block", width: "100%" }}
                    >
                        <img
                            src={src}
                            alt="stylianos"
                            draggable={false}
                            style={{
                                display: "block",
                                width: "100%",
                                height: "auto",
                                objectFit: "contain",
                                mixBlendMode: logoBlend,
                                filter: logoFilter,
                            }}
                        />
                    </a>
                </div>

                <div
                    style={{
                        marginTop: 40,
                        paddingTop: 24,
                        borderTop: `1px solid ${border}`,
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                    }}
                >
                    <a
                        href={homeHref || "/"}
                        aria-label="Go to homepage"
                        style={{ display: "inline-flex", alignItems: "center" }}
                    >
                        <img
                            src={src}
                            alt="stylianos"
                            draggable={false}
                            style={{
                                display: "block",
                                height: 26,
                                width: "auto",
                                objectFit: "contain",
                                mixBlendMode: logoBlend,
                                filter: logoFilter,
                            }}
                        />
                    </a>

                    <nav
                        aria-label="Footer navigation"
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            columnGap: 24,
                            rowGap: 8,
                            fontSize: 12,
                            fontWeight: 500,
                            letterSpacing: "0.04em",
                            color: muted,
                        }}
                    >
                        {navLinks.map((item, idx) => (
                            <a
                                key={`${item.label}-${idx}`}
                                href={item.href}
                                style={{
                                    color: muted,
                                    textDecoration: "none",
                                    textTransform: "uppercase",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = ink
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = muted
                                }}
                            >
                                {item.label}
                            </a>
                        ))}
                        <span style={{ fontVariantNumeric: "tabular-nums" }}>
                            {copyright}
                        </span>
                    </nav>
                </div>
            </div>
        </footer>
    )
}

addPropertyControls(PortfolioFooter, {
    darkMode: {
        type: ControlType.Boolean,
        title: "Dark Mode",
        defaultValue: false,
    },
    logoImage: {
        type: ControlType.Image,
        title: "Custom Logo",
    },
    homeHref: {
        type: ControlType.Link,
        title: "Home Link",
        defaultValue: "/",
    },
    capabilitiesLabel: {
        type: ControlType.String,
        title: "Label",
        defaultValue: "Core capabilities",
    },
    capabilities: {
        type: ControlType.Array,
        title: "Capabilities",
        defaultValue: DEFAULT_CAPABILITIES,
        control: { type: ControlType.String },
    },
    navLinks: {
        type: ControlType.Array,
        title: "Nav Links",
        defaultValue: DEFAULT_LINKS,
        control: {
            type: ControlType.Object,
            controls: {
                label: { type: ControlType.String, title: "Label" },
                href: { type: ControlType.Link, title: "Href" },
            },
        },
    },
    copyright: {
        type: ControlType.String,
        title: "Copyright",
        defaultValue: "© 2026",
    },
})
