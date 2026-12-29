var PAGE_B64 = "PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9Iml0Ij4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xLCB2aWV3cG9ydC1maXQ9Y292ZXIsIG1heGltdW0tc2NhbGU9MSI+CjxtZXRhIG5hbWU9InRoZW1lLWNvbG9yIiBjb250ZW50PSIjMGEwZTFmIj4KPHRpdGxlPlRlbGVjb21hbmRvIFRWQ2FzdDwvdGl0bGU+CjxzdHlsZT4KICA6cm9vdHsKICAgIC0tYmc6IzBhMGUxZjsgLS1iZzI6IzEyMTkzNjsKICAgIC0tZ2xhc3M6cmdiYSgyNTUsMjU1LDI1NSwuMDcpOyAtLWdsYXNzLWJyOnJnYmEoMjU1LDI1NSwyNTUsLjE0KTsKICAgIC0tYWNjZW50OiM0ZDhiZmY7IC0tYWNjZW50LWdsb3c6cmdiYSg3NywxMzksMjU1LC41NSk7CiAgICAtLXR4dDojZWFmMGZmOyAtLXR4dC1kaW06cmdiYSgyMzQsMjQwLDI1NSwuNzgpOwogICAgLS1vazojMmY2YmZmOwogICAgLS1nYXA6MTRweDsKICB9CiAgKntib3gtc2l6aW5nOmJvcmRlci1ib3g7LXdlYmtpdC10YXAtaGlnaGxpZ2h0LWNvbG9yOnRyYW5zcGFyZW50O30KICBodG1sLGJvZHl7bWFyZ2luOjA7aGVpZ2h0OjEwMCU7fQogIGJvZHl7CiAgICBiYWNrZ3JvdW5kOnJhZGlhbC1ncmFkaWVudCgxMzAlIDkwJSBhdCA1MCUgMCUsdmFyKC0tYmcyKSx2YXIoLS1iZykgNzAlKTsKICAgIGNvbG9yOnZhcigtLXR4dCk7IGZvbnQtZmFtaWx5Oi1hcHBsZS1zeXN0ZW0sc3lzdGVtLXVpLCJTZWdvZSBVSSIsUm9ib3RvLHNhbnMtc2VyaWY7CiAgICBkaXNwbGF5OmZsZXg7IGZsZXgtZGlyZWN0aW9uOmNvbHVtbjsKICAgIHBhZGRpbmc6Y2FsYyhlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCkgKyAxNHB4KSAxNnB4IGNhbGMoZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pICsgMTZweCk7CiAgICBnYXA6MThweDsgdXNlci1zZWxlY3Q6bm9uZTsgb3ZlcmZsb3c6aGlkZGVuOyBtaW4taGVpZ2h0OjEwMCU7CiAgfQogIC8qIGludGVzdGF6aW9uZTogc3RhdG8gY29ubmVzc2lvbmUgKi8KICAudG9we2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Z2FwOjEwcHg7fQogIC5icmFuZHtmb250LXdlaWdodDo3MDA7bGV0dGVyLXNwYWNpbmc6LS4wMmVtO2ZvbnQtc2l6ZToyMHB4O30KICAuYnJhbmQgc3Bhbntjb2xvcjp2YXIoLS1hY2NlbnQpO30KICAuc3RhdHVze2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjhweDtmb250LXNpemU6MTRweDtjb2xvcjp2YXIoLS10eHQtZGltKTsKICAgIGJhY2tncm91bmQ6dmFyKC0tZ2xhc3MpO2JvcmRlcjoxcHggc29saWQgdmFyKC0tZ2xhc3MtYnIpO2JvcmRlci1yYWRpdXM6OTk5cHg7cGFkZGluZzo3cHggMTNweDt9CiAgLmRvdHt3aWR0aDo5cHg7aGVpZ2h0OjlweDtib3JkZXItcmFkaXVzOjUwJTtiYWNrZ3JvdW5kOiNmZjVhNmE7Ym94LXNoYWRvdzowIDAgOHB4ICNmZjVhNmE7fQogIC5zdGF0dXMub24gLmRvdHtiYWNrZ3JvdW5kOiMzYWQyOWY7Ym94LXNoYWRvdzowIDAgOHB4ICMzYWQyOWY7fQoKICAvKiBncmlnbGlhIHB1bHNhbnRpICovCiAgYnV0dG9ue2ZvbnQ6aW5oZXJpdDtjb2xvcjp2YXIoLS10eHQpO2JvcmRlcjoxcHggc29saWQgdmFyKC0tZ2xhc3MtYnIpO2JhY2tncm91bmQ6dmFyKC0tZ2xhc3MpOwogICAgYm9yZGVyLXJhZGl1czoxOHB4O291dGxpbmU6bm9uZTtjdXJzb3I6cG9pbnRlcjsKICAgIC13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOmJsdXIoMTJweCk7YmFja2Ryb3AtZmlsdGVyOmJsdXIoMTJweCk7CiAgICB0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMDZzIGVhc2UsIGJhY2tncm91bmQgLjEycyBlYXNlLCBib3gtc2hhZG93IC4xMnMgZWFzZTt9CiAgYnV0dG9uOmFjdGl2ZXt0cmFuc2Zvcm06c2NhbGUoLjkzKTtiYWNrZ3JvdW5kOnJnYmEoNzcsMTM5LDI1NSwuMjIpO30KICBidXR0b246Zm9jdXMtdmlzaWJsZXtib3gtc2hhZG93OjAgMCAwIDNweCB2YXIoLS1hY2NlbnQtZ2xvdyk7fQoKICAvKiBELXBhZCAqLwogIC5wYWR7ZmxleDoxO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjttaW4taGVpZ2h0OjA7fQogIC5jcm9zc3sKICAgIGRpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDMsMWZyKTtncmlkLXRlbXBsYXRlLXJvd3M6cmVwZWF0KDMsMWZyKTsKICAgIGdhcDp2YXIoLS1nYXApO3dpZHRoOm1pbig4NnZ3LDM2MHB4KTthc3BlY3QtcmF0aW86MS8xO21heC1oZWlnaHQ6NTJ2aDsKICB9CiAgLmNyb3NzIGJ1dHRvbntmb250LXNpemU6MzBweDtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7fQogIC51cHtncmlkLWFyZWE6MS8yO30gLmxlZnR7Z3JpZC1hcmVhOjIvMTt9IC5yaWdodHtncmlkLWFyZWE6Mi8zO30gLmRvd257Z3JpZC1hcmVhOjMvMjt9CiAgLm9re2dyaWQtYXJlYToyLzI7Zm9udC1zaXplOjIycHg7Zm9udC13ZWlnaHQ6NzAwO2JvcmRlci1yYWRpdXM6NTAlOwogICAgYmFja2dyb3VuZDpyYWRpYWwtZ3JhZGllbnQoMTIwJSAxMjAlIGF0IDUwJSAzMCUsIzVmOTBmZix2YXIoLS1vaykpOwogICAgYm9yZGVyOm5vbmU7Ym94LXNoYWRvdzowIDhweCAyNHB4IHZhcigtLWFjY2VudC1nbG93KSxpbnNldCAwIDFweCAwIHJnYmEoMjU1LDI1NSwyNTUsLjQpO30KICAuY3Jvc3MgLmNvcm5lcntiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjpub25lO3BvaW50ZXItZXZlbnRzOm5vbmU7fQoKICAvKiByaWdhIGF6aW9uaSAqLwogIC5yb3d7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyO2dhcDp2YXIoLS1nYXApO30KICAucm93LnRocmVle2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyIDFmcjt9CiAgLnJvdyBidXR0b257aGVpZ2h0OjYwcHg7Zm9udC1zaXplOjE2cHg7Zm9udC13ZWlnaHQ6NjAwO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtnYXA6OHB4O30KCiAgLyogdGFzdGllcmEgKi8KICAua2Jke2Rpc3BsYXk6ZmxleDtnYXA6dmFyKC0tZ2FwKTt9CiAgLmtiZCBpbnB1dHtmbGV4OjE7bWluLXdpZHRoOjA7Zm9udDppbmhlcml0O2ZvbnQtc2l6ZToxN3B4O2NvbG9yOnZhcigtLXR4dCk7CiAgICBiYWNrZ3JvdW5kOnZhcigtLWdsYXNzKTtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWdsYXNzLWJyKTtib3JkZXItcmFkaXVzOjE2cHg7cGFkZGluZzowIDE2cHg7aGVpZ2h0OjU2cHg7fQogIC5rYmQgaW5wdXQ6OnBsYWNlaG9sZGVye2NvbG9yOnZhcigtLXR4dC1kaW0pO30KICAua2JkIGJ1dHRvbnt3aWR0aDo5MnB4O2hlaWdodDo1NnB4O2ZvbnQtd2VpZ2h0OjcwMDtiYWNrZ3JvdW5kOnJnYmEoNzcsMTM5LDI1NSwuMjIpO30KCiAgLyogbG9nIGRlbW8gKi8KICAubG9ne2ZvbnQtc2l6ZToxMi41cHg7Y29sb3I6dmFyKC0tdHh0LWRpbSk7dGV4dC1hbGlnbjpjZW50ZXI7bWluLWhlaWdodDoxNnB4OwogICAgZm9udC12YXJpYW50LW51bWVyaWM6dGFidWxhci1udW1zO30KICAuZ2x5cGh7Zm9udC1zaXplOjFlbTtsaW5lLWhlaWdodDoxO30KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KICA8ZGl2IGNsYXNzPSJ0b3AiPgogICAgPGRpdiBjbGFzcz0iYnJhbmQiPlRWPHNwYW4+Q2FzdDwvc3Bhbj4gwrcgdGVsZWNvbWFuZG88L2Rpdj4KICAgIDxkaXYgY2xhc3M9InN0YXR1cyIgaWQ9InN0YXR1cyI+PHNwYW4gY2xhc3M9ImRvdCI+PC9zcGFuPjxzcGFuIGlkPSJzdGF0dXNUeHQiPm5vbiBjb2xsZWdhdG88L3NwYW4+PC9kaXY+CiAgPC9kaXY+CgogIDxkaXYgY2xhc3M9InBhZCI+CiAgICA8ZGl2IGNsYXNzPSJjcm9zcyIgcm9sZT0iZ3JvdXAiIGFyaWEtbGFiZWw9IkRpcmV6aW9uaSI+CiAgICAgIDxzcGFuIGNsYXNzPSJjb3JuZXIiPjwvc3Bhbj4KICAgICAgPGJ1dHRvbiBjbGFzcz0idXAiICAgIGRhdGEta2V5PSJ1cCIgICAgYXJpYS1sYWJlbD0iU3UiPuKWsjwvYnV0dG9uPgogICAgICA8c3BhbiBjbGFzcz0iY29ybmVyIj48L3NwYW4+CiAgICAgIDxidXR0b24gY2xhc3M9ImxlZnQiICBkYXRhLWtleT0ibGVmdCIgIGFyaWEtbGFiZWw9IlNpbmlzdHJhIj7il4A8L2J1dHRvbj4KICAgICAgPGJ1dHRvbiBjbGFzcz0ib2siICAgIGRhdGEta2V5PSJvayIgICAgYXJpYS1sYWJlbD0iT0siPk9LPC9idXR0b24+CiAgICAgIDxidXR0b24gY2xhc3M9InJpZ2h0IiBkYXRhLWtleT0icmlnaHQiIGFyaWEtbGFiZWw9IkRlc3RyYSI+4pa2PC9idXR0b24+CiAgICAgIDxzcGFuIGNsYXNzPSJjb3JuZXIiPjwvc3Bhbj4KICAgICAgPGJ1dHRvbiBjbGFzcz0iZG93biIgIGRhdGEta2V5PSJkb3duIiAgYXJpYS1sYWJlbD0iR2nDuSI+4pa8PC9idXR0b24+CiAgICAgIDxzcGFuIGNsYXNzPSJjb3JuZXIiPjwvc3Bhbj4KICAgIDwvZGl2PgogIDwvZGl2PgoKICA8ZGl2IGNsYXNzPSJyb3cgdGhyZWUiPgogICAgPGJ1dHRvbiBkYXRhLWtleT0iYmFjayIgICAgYXJpYS1sYWJlbD0iSW5kaWV0cm8iPjxzcGFuIGNsYXNzPSJnbHlwaCI+4oapPC9zcGFuPiBJbmRpZXRybzwvYnV0dG9uPgogICAgPGJ1dHRvbiBkYXRhLWtleT0iaG9tZSIgICAgYXJpYS1sYWJlbD0iSG9tZSI+PHNwYW4gY2xhc3M9ImdseXBoIj7ijII8L3NwYW4+IEhvbWU8L2J1dHRvbj4KICAgIDxidXR0b24gZGF0YS1rZXk9InZvbGRvd24iIGFyaWEtbGFiZWw9IlZvbHVtZSBnacO5Ij5Wb2wg4oiSPC9idXR0b24+CiAgPC9kaXY+CiAgPGRpdiBjbGFzcz0icm93Ij4KICAgIDxidXR0b24gZGF0YS1rZXk9InZvbHVwIiBhcmlhLWxhYmVsPSJWb2x1bWUgc3UiPlZvbCArPC9idXR0b24+CiAgICA8YnV0dG9uIGRhdGEta2V5PSJtdXRlIiAgYXJpYS1sYWJlbD0iTXV0byI+TXV0bzwvYnV0dG9uPgogIDwvZGl2PgoKICA8Zm9ybSBjbGFzcz0ia2JkIiBpZD0ia2JkRm9ybSIgYXV0b2NvbXBsZXRlPSJvZmYiPgogICAgPGlucHV0IGlkPSJrYmQiIHR5cGU9InRleHQiIHBsYWNlaG9sZGVyPSJTY3JpdmkgbmVsbGEgVFbigKYiIGVudGVya2V5aGludD0ic2VuZCIgYXJpYS1sYWJlbD0iVGVzdG8gZGEgaW52aWFyZSBhbGxhIFRWIj4KICAgIDxidXR0b24gdHlwZT0ic3VibWl0Ij5JbnZpYTwvYnV0dG9uPgogIDwvZm9ybT4KCiAgPGRpdiBjbGFzcz0ibG9nIiBpZD0ibG9nIj5pbiBhdHRlc2EgZGkgY29sbGVnYW1lbnRv4oCmPC9kaXY+Cgo8c2NyaXB0PgooZnVuY3Rpb24oKXsKICAidXNlIHN0cmljdCI7CiAgdmFyIGxvZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2cnKTsKICB2YXIgc3RhdHVzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdHVzJyk7CiAgdmFyIHN0YXR1c1R4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0dXNUeHQnKTsKCiAgLy8gVHJhc3BvcnRvOiByZWxheSBzdWxsYSBUVi4gTCdVUkwgYXJyaXZhIGRhID9yZWxheT0uLi4gYWx0cmltZW50aSBzdGVzc2Egb3JpZ2luZSwgcG9ydGEgODc2NS4KICBmdW5jdGlvbiByZWxheVVybCgpewogICAgdmFyIHAgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKGxvY2F0aW9uLnNlYXJjaCkuZ2V0KCdyZWxheScpOwogICAgaWYocCkgcmV0dXJuIHA7CiAgICByZXR1cm4gJ3dzOi8vJyArIGxvY2F0aW9uLmhvc3QgKyAnL3dzJzsKICB9CgogIHZhciB3cyA9IG51bGwsIGNvbm5lY3RlZCA9IGZhbHNlLCByZXRyeSA9IG51bGw7CiAgZnVuY3Rpb24gc2V0U3RhdHVzKG9uKXsKICAgIGNvbm5lY3RlZCA9IG9uOwogICAgc3RhdHVzRWwuY2xhc3NMaXN0LnRvZ2dsZSgnb24nLCBvbik7CiAgICBzdGF0dXNUeHQudGV4dENvbnRlbnQgPSBvbiA/ICdjb2xsZWdhdG8nIDogJ25vbiBjb2xsZWdhdG8nOwogIH0KICBmdW5jdGlvbiBjb25uZWN0KCl7CiAgICB0cnl7IHdzID0gbmV3IFdlYlNvY2tldChyZWxheVVybCgpKTsgfWNhdGNoKGUpeyByZXR1cm4gc2NoZWR1bGUoKTsgfQogICAgd3Mub25vcGVuID0gZnVuY3Rpb24oKXsgc2V0U3RhdHVzKHRydWUpOyBsb2cudGV4dENvbnRlbnQgPSAnY29sbGVnYXRvIGFsbGEgVFYnOyB9OwogICAgLy8gbm90YTogb25jbG9zZSBub24gdG9jY2EgaWwgbG9nLCBjb3PDrCBsJ3VsdGltbyBjb21hbmRvIHJlc3RhIHZpc2liaWxlIGluIGRlbW8KICAgIHdzLm9uY2xvc2UgPSBmdW5jdGlvbigpeyBzZXRTdGF0dXMoZmFsc2UpOyBzY2hlZHVsZSgpOyB9OwogICAgd3Mub25lcnJvciA9IGZ1bmN0aW9uKCl7IHRyeXt3cy5jbG9zZSgpO31jYXRjaChlKXt9IH07CiAgfQogIGZ1bmN0aW9uIHNjaGVkdWxlKCl7IGNsZWFyVGltZW91dChyZXRyeSk7IHJldHJ5ID0gc2V0VGltZW91dChjb25uZWN0LCAxNTAwKTsgfQoKICBmdW5jdGlvbiBzZW5kKG9iail7CiAgICBpZihjb25uZWN0ZWQgJiYgd3MgJiYgd3MucmVhZHlTdGF0ZSA9PT0gMSl7IHdzLnNlbmQoSlNPTi5zdHJpbmdpZnkob2JqKSk7IH0KICAgIGVsc2UgeyBsb2cudGV4dENvbnRlbnQgPSAnZGVtbyDihpIgJyArIChvYmoudCA9PT0gJ3RleHQnID8gKCd0ZXN0bzogJyArIG9iai52KSA6IG9iai5rKTsgfQogICAgaWYobmF2aWdhdG9yLnZpYnJhdGUpIG5hdmlnYXRvci52aWJyYXRlKDEyKTsKICB9CgogIC8vIFVuIHNvbG8gZ2VzdG9yZSBwZXIgdHV0dGkgaSB0YXN0aTsgcG9pbnRlcmRvd24gPSByZWF0dGl2byBjb21lIHVuIHRlbGVjb21hbmRvLgogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgZnVuY3Rpb24oZSl7CiAgICB2YXIgYiA9IGUudGFyZ2V0LmNsb3Nlc3QoJ2J1dHRvbltkYXRhLWtleV0nKTsKICAgIGlmKCFiKSByZXR1cm47CiAgICBlLnByZXZlbnREZWZhdWx0KCk7CiAgICBzZW5kKHsgdDona2V5JywgazpiLmdldEF0dHJpYnV0ZSgnZGF0YS1rZXknKSB9KTsKICB9KTsKICAvLyBFdml0YSBpbCBkb3BwaW8gaW52aW86IG5pZW50ZSBjbGljayBkb3BvIGlsIHBvaW50ZXJkb3duLgogIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZnVuY3Rpb24oZSl7CiAgICBpZihlLnRhcmdldC5jbG9zZXN0KCdidXR0b25bZGF0YS1rZXldJykpIGUucHJldmVudERlZmF1bHQoKTsKICB9KTsKCiAgdmFyIGZvcm0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna2JkRm9ybScpOwogIHZhciBrYmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna2JkJyk7CiAgZm9ybS5hZGRFdmVudExpc3RlbmVyKCdzdWJtaXQnLCBmdW5jdGlvbihlKXsKICAgIGUucHJldmVudERlZmF1bHQoKTsKICAgIHZhciB2ID0ga2JkLnZhbHVlOwogICAgaWYodil7IHNlbmQoeyB0Oid0ZXh0Jywgdjp2IH0pOyBrYmQudmFsdWU9Jyc7IH0KICAgIGtiZC5ibHVyKCk7CiAgfSk7CgogIHNldFN0YXR1cyhmYWxzZSk7CiAgY29ubmVjdCgpOwp9KSgpOwo8L3NjcmlwdD4KPC9ib2R5Pgo8L2h0bWw+Cg==";
// Relay telecomando TVCast: HTTP (serve la pagina del telefono) + WebSocket (inoltra
// telefono<->TVCast). ES5, pensato per il Node vecchio (~4.4) che usa TizenBrew.
// Nessun DevTools, nessun debug: solo un server su una porta della LAN.
// shortcut: niente codice di accoppiamento in questa v0.1 (LAN fidata), aggiungerlo prima di distribuire.
var http = require('http');
var crypto = require('crypto');

var PORT = Number(process.env.PORT) || 8766;
var GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
// HTML del telefono incluso in testa: TizenBrew scarica solo i file citati nel package.json,
// non web/index.html. PAGE_B64 viene anteposto da gen (vedi web/index.html = sorgente).
var PAGE = new Buffer(PAGE_B64, 'base64');

var tvClient = null;   // la connessione di TVCast (una sola)
var phones = [];       // le connessioni dei telefoni

function log() { try { console.log.apply(console, arguments); } catch (e) {} }

// ---- HTTP: serve la pagina del telefono ----
var server = http.createServer(function (req, res) {
  var url = req.url.split('?')[0];
  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(PAGE);
  } else {
    res.writeHead(404); res.end('404');
  }
});

// ---- WebSocket minimale ----
function acceptKey(key) {
  return crypto.createHash('sha1').update(key + GUID).digest('base64');
}
function sendText(sock, str) {
  var payload = new Buffer(str, 'utf8');
  var len = payload.length, header;
  if (len < 126) {
    header = new Buffer(2); header[1] = len;
  } else if (len < 65536) {
    header = new Buffer(4); header[1] = 126; header.writeUInt16BE(len, 2);
  } else {
    header = new Buffer(10); header[1] = 127;
    header.writeUInt32BE(0, 2); header.writeUInt32BE(len, 6);
  }
  header[0] = 0x81; // FIN + testo
  try { sock.write(Buffer.concat([header, payload])); } catch (e) {}
}
function sendClose(sock) { try { sock.write(new Buffer([0x88, 0x00])); } catch (e) {} }

// Estrae i frame completi dal buffer accumulato; ritorna {frames:[{op,data}], rest:Buffer}
function parseFrames(buf) {
  var frames = [], off = 0;
  while (off + 2 <= buf.length) {
    var b0 = buf[off], b1 = buf[off + 1];
    var op = b0 & 0x0f, masked = (b1 & 0x80) !== 0, len = b1 & 0x7f;
    var p = off + 2;
    if (len === 126) { if (p + 2 > buf.length) break; len = buf.readUInt16BE(p); p += 2; }
    else if (len === 127) { if (p + 8 > buf.length) break; len = buf.readUInt32BE(p + 4); p += 8; }
    var mask = null;
    if (masked) { if (p + 4 > buf.length) break; mask = buf.slice(p, p + 4); p += 4; }
    if (p + len > buf.length) break;
    var data = buf.slice(p, p + len);
    if (masked) { var out = new Buffer(len); for (var i = 0; i < len; i++) out[i] = data[i] ^ mask[i & 3]; data = out; }
    frames.push({ op: op, data: data });
    off = p + len;
  }
  return { frames: frames, rest: buf.slice(off) };
}

server.on('upgrade', function (req, socket) {
  var key = req.headers['sec-websocket-key'];
  if (!key) { socket.destroy(); return; }
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\nConnection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + acceptKey(key) + '\r\n\r\n'
  );
  var isTv = /[?&]role=tv(\b|&|$)/.test(req.url);
  if (isTv) { if (tvClient) sendClose(tvClient); tvClient = socket; log('TV collegata'); }
  else { phones.push(socket); log('telefono collegato (' + phones.length + ')'); }

  var acc = new Buffer(0);
  socket.on('data', function (chunk) {
    acc = Buffer.concat([acc, chunk]);
    var r = parseFrames(acc); acc = r.rest;
    for (var i = 0; i < r.frames.length; i++) {
      var f = r.frames[i];
      if (f.op === 0x8) { cleanup(); socket.end(); return; }
      if (f.op === 0x9) { try { socket.write(new Buffer([0x8a, 0x00])); } catch (e) {} continue; } // ping->pong
      if (f.op === 0x1) {
        var msg = f.data.toString('utf8');
        if (isTv) { for (var j = 0; j < phones.length; j++) sendText(phones[j], msg); }
        else if (tvClient) { sendText(tvClient, msg); }
      }
    }
  });
  function cleanup() {
    if (isTv) { if (tvClient === socket) tvClient = null; }
    else { var k = phones.indexOf(socket); if (k >= 0) phones.splice(k, 1); }
  }
  socket.on('close', cleanup);
  socket.on('error', function () { cleanup(); try { socket.destroy(); } catch (e) {} });
});

server.listen(PORT, function () { log('relay TVCast in ascolto sulla porta ' + PORT); });
