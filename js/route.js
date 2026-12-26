// La route de 2014 à 2026 : décors, lumière, panneaux, conduite. Se charge après dessin.js.

/* ===== les icônes des applis ===== */
const guill='M0 0c-3.400.8-5.400 3.500-5.400 6.800a3.300 3.300 0 1 0 3.300-3.300c-.2 0-.4 0-.6.1.4-1.200 1.500-2.200 3-2.700z';
const ICO={
 promulgo:'<rect width="64" height="64" fill="#c4f34c"/><path d="M21 49V26a10.900 10.900 0 1 1 13.800 10.500" fill="none" stroke="#101310" stroke-width="6.800" stroke-linecap="round"/>',
 citation:`<defs><linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5b1a90"/><stop offset=".55" stop-color="#a83482"/><stop offset="1" stop-color="#ff4a7a"/></linearGradient></defs><rect width="64" height="64" fill="url(#gc)"/><rect x="15" y="17" width="34" height="31" rx="2.500" fill="#fff" opacity=".4"/><path d="M15 24.500h34" stroke="#7b2d88" stroke-width="1.400" opacity=".7"/><path d="M18 20.800h28" stroke="#7b2d88" stroke-width="2.200" stroke-dasharray="2.400 2.200" opacity=".55"/><g fill="#fff"><path transform="translate(25.500 30.500)" d="${guill}"/><path transform="translate(32 30.500)" d="${guill}"/><path transform="translate(33.500 38.500) rotate(180)" d="${guill}"/><path transform="translate(40 38.500) rotate(180)" d="${guill}"/></g>`,
 klaxon:'<rect width="64" height="64" fill="#15161b"/><rect x="16" y="16" width="32" height="32" rx="4" fill="#fff" transform="rotate(45 32 32)"/><rect x="18.800" y="18.800" width="26.400" height="26.400" rx="2.500" fill="#ffc20e" transform="rotate(45 32 32)"/><path d="M26.600 24.300h4.500v5.600l3.200-5.600h5l-4.300 7.200 4.600 8.200h-5.100l-3-5.700-.4.700v5h-4.500z" fill="#15161b"/>',
 vertige:'<image href="data:image/webp;base64,UklGRv4XAABXRUJQVlA4IPIXAACwSACdASqQAJAAPkUaikOioaEYThYkKAREtgBh1Roufy6/B/LN8oFW/sn9j/Vv9092fXp0b5WfL3/M/wv5N/PH/Ff8v2J/mz/f+4B+sv65et36mP2q9QX7N/tx7x3+q/Yr3Xf3n/W+wt/Qv8d/7PW89ir9xfYR/bH00P2++GL9sv/P/pPZ7/9N6vfe/BvybeoP2b90uTZ1J5jfyv7wfrf7b+3Hxt/qe8/5Ef5PqC/jn87/0n5k8HiAD6z/7zxGP8D0T+0HsAfq1/pfzP9a/wi/UfYC/nP9x/8f+H/Jn5A/+3/Pf6r9x/cN+i/5D/w/5b4C/51/aP+f/g/bc9ov7K+0B+2ir3alXxglwv7+j5npqjIaev9UGemdiWZAZA7+vPrAj4FzWk48cA+HJ//7s35eD/sT8tLcUNMUXInk0vkp8WHHot9Lx4Xc56U/hZfwU5EPWKd4eyd/0dfsf53k+Lge5HDhhBK4X/AydaNM4aJmjVPU1K3XXMLhhhyh7OrILD3/fhgMH8LLPt/Axe92PCqsfgc/Qtm7uy5mpykicPBECe5LGMWpmWhgMXUwSdizEkSqruYxAxRqvgSEQjTteOLEtxn+vdk2Brh5UhBpf7Nw8jVXbfo9Ip4rUWiV3HtxD8+ukqJplXYKdrHpFU8NuYrTxEeY6kR0WgMPPW6WNScMYtV/WmuT3vmvPoxRc+H6aTa83dossO52NpNK3GMfVuJCWy83joeKdxR5UN90o8WMGUd1UabldRKIEt27u0il7qEAbbAkO9mQP/7vEb8AAAD+/SjS/ytzivOK7Yr/6Ir0se3rf7HS1uzYp75jCO9h/3VDA6D9Zn2Q3ZLycV1Hz9T798N15vfZIqVJ9EAgaxoRZloBoFXMj0QFk7DslrlwdlVFrJRw3qRzsU/2z0K4wFn824pv3/m2b8Y7MRP9P7aSmZ5RhSIwnvMStq6DZgSZdgZVgeHQthM/cZn662FOi0FCX9oV/Dmy2L3N4lbVZUKmmknHXBmRv0FUuaWPzkLDefjg9RT5fA1lvv51DYhuGsAyoRZJo1BBiIQA/qo+/1ul3c4M4Hvytb4qgdzCvw9QsXBsli3cWPcAT7/mxXD6RdW+LxONrFLPOTMLTrwADD8/Ubtn+JfAll6s1T+xxM8Woz0lR5ZeuVC2utI5bB3BDHhmZs7HJoSV2ss9SSBasHZ1X1/QD5/JlBhSDyL8iL6oWAQEacRh9OufmwxFWFgqGdrTCh+ezr4zZ5bFfzakE5e8EExOVILsyzX0t6/R1zgfF1rjvpgWTxcIwaGksW4hhGaVK3c/ie6YfU3KX76WZjXm0CLTpt49kWkJBqTTXpPN34eyX0nh9Nb881cRxIez8pwHnM+EOmSqgzL/qSqXIsVJl6lO6oIpfpjY/4upOelxzDqNrTRjDTRsQYZK5hjghQzzWicdVhI4r95P0EIVO/JZArnLAROr5yEfM/YiCqJgLF0vkQm2uktIzwotixT9WVPF6mObiQpssUQa40xN5f+p67f+uJYfT9fuvuFz8SzFt7VM8E1WBQVSLu5UpPC6AQN84h1rNJzHXVfXzVxSUypCSa8CpJAvJ+a7MpREVNdLNd0pLV3qsAFXVn0AeZex73cVgEw2bnz7UK/q4Y3lNyoxiHXf31Y64mIXq52OGw6t2/nbc0QBA304J0CmwFrNmFWUx1IMAB+m+9OgEEnRGC5zSyMGrHmAIc6szYdKHXUuZPbmgDGLUZ+u0Z9v7xENl1sJlZdrG3Jp5EUMYluZ+Lj2W+x7YobwK+gnapBS4yOc+cIpDmpfBh9mtqT7aQCWyTdwIz+U9BLWDzcsPV2R95/5AvT+3yd/0Sedk5ioJBuVHTLbcaK8YSUdQPZ2nW3fdm3ikqzbFcurOqb5BJ2uLOUqNxOaDBFgylSx2Vw12cKhjZTt3jXkFvwR4Hv6HWhBHjo47Rb1yC1LamlOApysK9rt1qNhpu6gbPc85DbkQN6uFb4/zMSXeAw9X3qbBozMKQSS+rm+27g80jNl5srKKnxdQVeG85tG6vHEUwy6Gq2jgOTMUEAzCbBpynjw91EkXGKsp8kzaVa3CFkyllJkL6GU9ef25OypQ+OyKvDk0rLtO6xDE4W8EtIkMF+LxlWRcJvX4yvSLLXiSKYyYcKwv8lPvMEI4Eikd/EkVjuScR6+7QXEPzA52MMUeba+MeULi4bjRxYnAfnFzfkYtz1D05AILtwzOj4PM4hS2nWlJ4ig5xJhS2eL+pO9lau4b2pgvrDRnaOhCUvCaXSrh45VSJE5H+FKdfZ4dxYs9XdUBHVpSQuR+Xary1VB63LrSRCHwfcG68KnZXQIxm69qNUQEl2U8MRztZtYALqeS3VPP9x1gUt31rSw5+ju/M2pw2wdal4yMJkdD04REn/4WF1xT0pxI42J350v9rsMe8wI0wiZ4iKdS6un+j0CizmUYyK3LMZNeD8RFlOJvyHN42noZX1hbCeCEK/fhBxn6CvH/8zTpRWyoZtraYQ73Js034aOR5lN4KfKrNvr2KikCeJDkISX9k9xdaCrxueMycfbkzyTa9F9N+LxLsWcyxUIdSt1K3x5U0AhaD46d/6BA53pxDKE++ePEZKVXrc9nn2JLfYeVuTxIccf71vjcHlst7MlOo0XtFwbKg1648TZSSOxely0FeOGIA2PTUYvnpDtBEd2IytXEPImICfLSC8UYOU75vJDR5f+v3GFvMnQQXTjaQyZHRWks/aYsVaKTMnecnVg/9yQM9tS/Ea8Xpf1+ON4B1accaOw/cRECxdmTBh0zlkd8cWZNYI/M9ap5LXaB0mVMkCtYV0dN9oh9DK7EAcN3xqnIF0ICM6GKDUnENby75eWH4snYCLqboSIQgY3CQl6UKZcbvrs65S3uyi34rzHL6gXrVym7Tv1l41iv9NL8I/8b32JJNmQ36+adFpo5CNnJrLirEGkwbXzxwMtv6+67o97P2ez0/NMEHxWEkVfxB6CDRNmo++b8romt3og5vAuamaGvXpF0f/b093PJg8xonpATx+KpSkcp7d2FS4Rol9Oq7GHE+EWadgd0YxRERa/d4Gy36lRMunYWPrkE/6xJiWbUPW+4mVmTMxdVGp4fNuNQBJWInxxIdSNpgyVt8xXGJJSsxxdE8KY4uGmNXcpcdslOFcLjq9t3+cGwyvSkywZVVfBU0vqdD8TFQupYz/rXw0DD2qgwK/2HuptNEHjP/AcnTDeC8JVPEWvsjOwXTyik2z1J25rDNq2exiAaAFX9WOK+PI4dq98Q1KnZrSR4qeZX1f7K7/4b8R9dg6Dgw3MNLMSQfjX9Pva6J5+Ct60aS5pYYi09ZFMpuNKohIn3ZXM/ABAVTsyA0Oi+NT1d9uy00ihjiRjQKKinM64TvXueBL9Vbl98zu8exgibFGZ9mIChZocitOLQQc0A8dz9MsRIXkx10oQZL+JVXsFQohQg4Gyk5Sz2ipwqg0T/JNqxH4xtD+Azk4T3O+Bk54a3jBTvtB5SXa2ZR1PA7i+xsxPvGbcQZnKXF0pBHHpTZtEBjoCMqELRy5+LijW5d/H9DoOxojeIP/9Hot73Lq/4Sz5z8OSusUgkOF2ZaA9v1ZkSQKH9tj6OQYHla52EnBpbedmU3TSUTi31o7vrSrcMWnp8NmTCzir8pJTjX7wCYADfTpT6h2xhBw6N+R+usnxnVLb6wuMsVhxjA8NdJbr8OR/L3b53GzbYLTcpocot8Txnp3TrMSKLKBpX1O21JezeG1YFixTttJUWKWqYCjWh717GjBViqoIhPXoTUJ0hFudFD6v+8H7ul7cYfwYZbMFgg1DEsSh+jtL3VISyeMu/FWABL2CeD9kX5DbLgtvule9jjpQQQ6AL+zUyPl0DdQBv8yPBc0ukhIzBqFrkwNhkEOxeHEN1OaXDzQo7Gw5n+jjbb+9ucfgY8wbIrSomdp6rCiZ95AUi8J3qm7kjdAt6JhxUf98+W1KBVLy4XsRZnu2uRqZ5rhlxpAbcOKrgucF5IOL4NJ5CxbJ7qCsn0AXqyTPF+yYaPfg/38fIIR1yfO1IMsNagnH2b1Zi2DwYl8sBauSk5ZjbtM9mr+7Yy4pl1SUp9ybMm2eQ0nImQxQ/trpdCORKT6Lsw4sMbTmP567i0+IQ82qDMj3jxSyXJrkwlTP2kLK29MkhcDd6QWIMn+IfqunWWOYZqX78K5OVu9qsGBQ8TX63PPboLK1BnmZEMP0zxEdHx42zgMZNyT868fbt+MxR0kG5hBf7Eij139XBh5adt/+SUqKlBWzi8Qsm4Mzb939GNifTfRQgfTf3EBwLop6zU8dZlwokZQMqZ566Q+YqQ1cCRWp9fiGFdKvVTJ/WHdHNf1EyaS3YKNR7WqUWApFJnb4xlwzHKEuf97xW11U5GIYOk92f8zMQ3KkaPHHLDK/FdYJTYp767NJf+eqUCAf9bvr/0w9UnJVQVV4w1HSg4uufozmW5iq3HVAb22E4S2UNHcTTR5RSIHKSEx3M/OhqukT/16ObhQYN90Q9LRW8vK8mj+Ugsf8yhB/dqnHEZHKsq0ycgGI5vw1SvhxihjqPjZ7qufK7YL8DfnaqmoEyr9INvGAvS7+ran/Rra0E4aHq+efnJe6cSic6x20mF5MNpFJcEhnhdfIRdSrT0pAVShzCH5SZfKrRZ27Y3NgRKP4Y42kWMR8bhz75evyNMWtrDq5i+jd2u1JX9xG+zOl5EXr2ST7/gHM0H72Qd5/6jqupXGXZ03VAkmCNw09SaeLd9XUCggHy1DHtWFk18OmMndlLK3rBGGxoCzqyZI/dBKWz1/zd/DeW9bOIx1EGh9m8ZPOsOwINz3KIRKDDFsOuvHca1Eh39a7alEffdHQUU67NHX/B7H4R58NGTzcMXPZIU+8V70H7tEcuB8d4ukAuKxMD+H7VNazPHQ3+mO0PEaACumSDICRBX1xG6+uVgyHHagXuWA9ZnJp0gk0zb0qBpTvhvaiMsP1xb+OYac9g0Ph9yxu11pwa3YTkQCbrdD2is7SmvYkMGhCm2jY2ReInH9moWI9leu7PYvrbzP55KsjoHvx8VxS3vvbw77aYzJxziyHPPSDUMGKFohYQIAXyRoPLlqg+1xjB1tms7GsHWkn5pUYDdjvyUqyqlN/SFMyWlRFHU1aqv1DiK8pny0UiLNgmuQYUDpwFurrqjqkrbfDLQZsoVMVNZHUYDtB57ZG59XJ9PZ2jI1mK6WZekOsIh7yHukULZjA5FS7m6grO64yrjstvktRtXQ9pbKRzukCeS4TWT6QbDjMeh9hjTnCwMgah9mRp/doG4s9vUtmX1vCpFBfcdTArpbGqTr+JSkSpCYJIHfeen81OUds7lO9UHvzGJQnhVRYi8mYkijbIOqKZlkgUoWSI29pwkC6KRIkKkAUvSDrTPJcHJ+kfrdZKA4Q3Ern+2ULnQrwXPO2+bTKF51bVDqGxz/078kzx8XpCHr/TnaOIuFRWlgfYKIrnI5wrNi/0D5eK/Wxub+ZIdn49L9j8sM5oUO6fAPj5ECyv25i3OF+7pnuhfxTl2Y8D1Tqdp+z0GPwDOVp5dyQr98rZEzWo+BVSKf7jL7AnxwF4xZuVFIvm/f2XBWya6eWK2Mjzk0pTk+SuwjSBTCxr8BPyBsSYsB4LDjR5hHOHP4kkUtKK5PVFroaLp5mDLu2bFJ9mMkmBdY0ILn8aslFgD1wlJ03S6UwmRkgoF8Pk4DXFUuJJFfppeRFO5d0k/smdgpJB9f4BAlPkEA7LCVla7s5CSN7LsQamIPBzy67VsznwVgru5G7gWTE6HYlePNBscn/WQITirNDYOXdrt91Zb6+LGGshwiK1sFFbwABHtfMn5VXs1Utw86UFBPvIp7TsyCfhOtH5ohn7BcmXY9K1q0dXh/GgT9mS9mao9CMcdC68FPm9WhHka2a8VxkJJ1WzxAEeR8XR0KJPXI9Wq7Ojo9ocATDI+ib+PxqQKlp4zzhlRhmlLNPf/MAQzWadfjPIiHo7c35VSZuZqI+Uw2DzqsImf6X4WJDGg12V/zTP2sU9DqyVQqKEjVdRNo2owtKXO7zx3K6NYbSupjGTBHT6feYxkvvArxlr3BR/D5uRjr5cY0kIF0udoWBaivgrSgtPLrAVfjnK1Al1+UotCG2ZXGQRwa8MN5gZ8FXL5LIjXoczC8k3tLEvGNwzYcf3valnRUTEXlcMow/6qxcSpHfJXBZ6eaM4X1JAhthJ9CL+luSrueMPjjWWhU8YuM+WXvFSHd9JS1KOndDILA/ia97PGwYLUirsveQQN1IhP2u+v8fNZf0l1XaAbMAQtUTqN05ZkF/pABdeMPCVkk+LQQ7mqWUf5cnmQ6MiVIfJWW48QVkin1L6zZcucfTT2i+J7vYQ0xCx9AC8GHg9Lv75bulF5GtyMUdhJAJCzZzP5ubOLHen5kh1llc7jRw5gR9z1WO9yo+l0NIpIwCtcQ92jmyIy8KFfyJupK3r0pfbmYEhOnUZG5I72B4PbLGP6s9LRJqz1tXWexsIEuPZ5k2JfQ9du4jegxOTNkWNBo8Yg+iihSq/2YS10oXppdwTO8XCSBhNbRvEyhjfqfxSWmJrCQeL7ICnYQk1amFOKVhkEwm+ZXSWRqQkP7tFPLpHmh1fQ6oNvOJB6gNdwAN+iGrbeUrjNbLhlVbMAF3C1pwxCnnZLluNKBj7Ss1MT9T75aVidS8Q+cJITaJRPCFYw7KlGjfTqN7mYM54ujDSRWKBWJtx3soKMqcJyU/th6Lpg9xMSIUoT7RC5oVU3huvPGECXY+AWQuCLSW8U8ZUeVUT48Ui/sK3ViKQ7xyGg2Mao06bgEttxFV0k+Upm+ql1b8sht02GyF3H7cItHedjQhORRX6RLsDRRCD6uUpto7ot0xrTqoDcX6yU9mj/Nbq01umRukSHQz8MSfWXn4W0rJyB7olOhEHKjflj9WHc7iddiLoscnEr36fV5UjLDC9DUSfBbcMf21N6594r8FfYiTCdcv3nZuFiuJnuMlbiZgD//ZwJ4vs8iRM/itILijOmwuP17ewyZeEtgoYtFz0oIdj8CS+HCOkR1qQFrKPJ6n+ujpWgyNQr6bNvi6jI8tVl6JFOe4UL9U3owtTWDUpi/x49BcM1VoLLwb7gAIiGk7RBhMizo/4oE2w3cF/rUk2NavW4d8OucdZ32TX2nH2SAWxF0YorCIFCHcEXD1rHS0ojlsYGaggdUgyFpwpgAH8QaS9o9VonK2VXiGWcE6F97vMSqgsb2uF4ptGmWSlyXvLVCezsrQxVCZ43/yVeOYJMPOJvLEg1SEnEVR20Zcm+qXxQTK9v/wjwpsx9oK2k15YEwQQXY39HwxfXpGp2/AaErOqA1s/fpfUMQrZA/P4k0nt3KLK4s9lu88FuV2kUgaVDUkytPqE/G5t1Vdsajq8MeLkXLygJBfbxN1yVym2jh9Fwxl/m5xidLCoj4tuw/pI0y24kZzNsa78nDAnWyfO91uLmFpiMUJM8eV6feHOJzKCM5TfWMTmCH9b8Sggpcv6ufgK39/e5zAk/+/ZfrzTCDgfmXDEAToylO3NMVu1piWXWO+Cxv0PSKKd+poCRKvKD/rSnBQzICh+N3h7RstrAQrAyn/K9WZayzN91pN/BxTK46Rx1fmorTYp7Z+QacPflDLvV08z8oSAmJT//ksCMZcAxY0JtWkT4zHpLXIaR1Ep+mP0S6Kytlmyv1TychAxP5f31fggrpQj4uh2TJDp0K2EtjDX+C3KJdsvk9LAqTGYITpPDf249dVtUIK3uPXghD6RtBw9F1dMLCrbcugfcLCiQG+gsDY5fVgZud5SIZdl9psy0sFZ5crcZP0L7mhjzZBGepWLPxrSXK+GIoq//yyct3asQeMKPzMmtvT0XUDB8fu40Q8144W1jbMlvLeW6KAHXFjBmTyABjV03D6ac8wsVHY8HQor3KA4IKcJ1vF+O4VJXLF0gIUK3mzO5FFi3ZZQVekwDlO1AghOB4tVIk0KbktVqaCUpgfwe5JaLZSN3OnYnGuDTsTcCK6FJBZLHdfcb1ABMJS2IoO9LM+gzpBx88k28gp8QiMUHlV5kZJyQX8djp4DmDpIYX9cd86WLaR1+5ibSK1gon3yPEHS6xVafG8usSP691kFtEpXNHnmgdlmYChiaxhoYL02ADxMJG+gAAAAAAA" width="64" height="64"/>',
 aleau:'<defs><radialGradient id="ge"><stop stop-color="#12474d"/><stop offset="1" stop-color="#041a20"/></radialGradient><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8ff8ea"/><stop offset=".6" stop-color="#2fd6cb"/><stop offset="1" stop-color="#127782"/></linearGradient></defs><rect width="64" height="64" fill="url(#ge)"/><path d="M32 17c4.500 7 9 13.400 9 19a9 9 0 0 1-18 0c0-5.600 4.500-12 9-19z" fill="url(#gf)"/>',
 carlocator:'<defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2f8f6d"/><stop offset=".55" stop-color="#4a3570" stop-opacity=".8"/><stop offset="1" stop-color="#4a3570" stop-opacity="0"/></linearGradient></defs><rect width="64" height="64" fill="#111113"/><ellipse cx="32" cy="50" rx="27" ry="11" fill="url(#gl)"/><path d="M32 51c-5-8.500-12-14.500-12-24a12 12 0 0 1 24 0c0 9.500-7 15.500-12 24z" fill="#f02a31"/><circle cx="32" cy="27" r="8.600" fill="#fff"/><path d="M27.500 24.500l1.300-3.200h6.400l1.300 3.200c.9.300 1.300.9 1.300 1.700v4.300h-1.900v1.400h-1.700v-1.400h-4.400v1.400h-1.700v-1.400h-1.900v-4.300c0-.8.400-1.400 1.300-1.700z" fill="#111113"/>'
};
const svgIco=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ICO[k]}</svg>`;
const imgs=Object.keys(ICO).map(k=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${ICO[k]}</svg>`);return i});

/* ===== les décors de chaque étape ===== */
const mouton=(x,y,k,d,i)=>{const s=-Math.abs(Math.sin(hk*9+i))*18*hk;g.save();g.translate(x,y+s);g.scale(k*d,k);for(const a of[-9,-5,6,10])R(a,-9,2.600,9,'#262a35');for(const [a,b,r] of[[-10,-15,8],[-3,-19,9],[6,-18,9],[12,-14,7],[0,-12,9]])C(a,b,r,'#fbfaf5');E(19,-18,5.500,4.200,'#262a35');E(16,-22,2,3.500,'#262a35');g.restore()};
const D=[
 null,
 ()=>{ // garage, décembre 2014
  R(-218,-122,436,122,'#ece8df');ombre(-218,-122,436,122,.16);vitre(-200,-90,262,90);petite(-134,'#2f6fb4',.58);petite(-8,'#f1c232',.58);
  for(const x of[-200,-113,-26,60])R(x-2,-92,4,92,'#5b6675');R(-204,-95,268,5,'#5b6675');
  R(84,-84,112,84,'#c4cbd3');for(let i=1;i<8;i++)R(84,-84+i*10.500,112,1.600,'#9ca6b2');
  R(-228,-146,456,30,'#d8322a',3);texte('VILLEBON AUTOMOBILE',0,-125,18,'#ffffff');
  for(let i=0;i<13;i++)E(-218+i*36,-147,22,7+rnd(i)*4,'#ffffff');
  for(const p of[-232,228])R(p,-206,5,206,'#7c8696');for(let i=1;i<14;i++){const x=mix(-230,230,i/14),y=-204+Math.sin(i*PI/14)*24,w=Math.sin(t*4+i)*2;P(['#e1251b','#ffffff','#0b4ea2'][i%3],x-9,y,x+9,y,x+w,y+18)}
  gens(150,'#2f6fb4',{y:0,k:1.250});
 },
 ()=>{ // Irlande, 2016
  E(70,26,330,122,'#4fa55c');E(-10,30,220,96,'#63b868');
  for(let i=0;i<4;i++)L('#3f9150',2,-120+i*90,-62+Math.abs(i-1.5)*9,-150+i*110,-8);
  P('#8b9095',-262,0,-250,-52,-222,-66,-176,-60,-160,0);R(-232,-160,26,98,'#fdfdfa');R(-232,-132,26,18,'#d8322a');R(-232,-94,26,18,'#d8322a');R(-237,-164,36,6,'#39404f');R(-230,-181,22,18,'#ffe9a6');P('#d8322a',-235,-181,-219,-194,-203,-181);
  R(24,-108,122,46,'#fffdf6');ombre(24,-108,122,46);P('#c8a05a',12,-104,34,-142,136,-142,158,-104);P('#dcb974',20,-112,36,-140,134,-140,148,-112);R(112,-158,14,22,'#e6e1d4');R(76,-92,17,30,'#c22f27',2);for(const x of[40,110])R(x,-94,20,16,'#3f5878',2);
  if(!calme.matches)for(let i=0;i<4;i++){const a=(t*.35+i*.25)%1;C(119+a*26,-164-a*42,4+a*9,'#ffffff',.55*(1-a))}
  for(let i=0;i<30;i++){const x=-262+i*18;R(x,-15,17,9,['#a3a7a6','#8f9594','#b4b7b3'][i%3],3);R(x+7,-24,17,9,['#b4b7b3','#a3a7a6','#8f9594'][i%3],3)}
  mouton(-120,-24,1.150,1,0);mouton(-62,-46,.8,-1,1);mouton(178,-30,1,-1,2);mouton(230,-12,1.250,1,3);
 },
 ()=>{ // résidence, été 2017
  R(-190,-170,300,170,'#f2ddc0');ombre(-190,-170,300,170,.2);R(-200,-180,320,13,'#c8694a',2);
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){const x=-174+i*57,y=-158+j*54;R(x,y,30,36,'#4a6484');F('#d5ebf5',.4);g.fillRect(x,y,13,36);if(nuit>0){}
   P(['#e8a13c','#ffffff','#e8a13c'][j],x-4,y,x+34,y,x+40,y+11,x-10,y+11);R(x-8,y+30,46,3,'#ffffff');for(let k=0;k<7;k++)R(x-7+k*7,y+30,2,12,'#ffffff');R(x-8,y+41,46,3,'#ffffff');if((i+j)%2)C(x+4,y+28,4.500,['#e1476a','#f2c230'][j%2])}
  R(-52,-42,34,42,'#a94f36',3);
  arbre(178,172);R(128,-15,66,4,'#8a5b3c',2);R(128,-27,66,4,'#8a5b3c',2);R(134,-13,4,13,'#5b6675');R(184,-13,4,13,'#5b6675');
  gens(148,'#8a6bb0',{chev:'#eeeeee',y:-3,k:1.120});gens(172,'#5aa0a0',{chev:'#dddddd',y:-3,k:1.120});
  for(let i=0;i<20;i++)C(-196+i*15.500,-5-rnd(i)*5,4.600,['#e1476a','#f2c230','#ffffff','#e8713c'][i%4]);
  const m=calme.matches?40:Math.sin(t*.5)*54+42,d=Math.cos(t*.5)>0?1:-1;g.save();g.translate(m,4);g.scale(d,1);L('#39404f',3,-8,-8,-28,-28);R(-10,-14,28,11,'#e1251b',4);C(-6,-3,4,'#171a22');C(13,-3,4,'#171a22');gens(-32,'#f2b430',{k:1.350,bas:'#3f6a49'});g.restore();
 },
 ()=>{ // lycée de Massy, 2018
  R(-220,-124,330,124,'#efe3cd');ombre(-220,-124,330,124,.18);R(-226,-134,342,12,'#3b6ea5',2);
  fen(-206,-112,9,2,24,32,35.500,48,4);R(-92,-60,74,60,'#3b6ea5',2);vitre(-86,-54,62,54);R(-94,-160,78,28,'#3b6ea5',3);texte('LYCÉE',-55,-140,18,'#ffffff');
  for(let i=0;i<5;i++){const x=-216+i*24;P('#1f3f78',x,-134,x+20,-134,x+27,-154,x+7,-154);L('#7fa6d8',1,x+3,-144,x+23,-144)}
  for(let i=0;i<4;i++){const x=6+i*25;P('#1f3f78',x,-134,x+20,-134,x+27,-154,x+7,-154);L('#7fa6d8',1,x+3,-144,x+23,-144)}
  P('#ffffff',164,0,169,-190,175,-190,181,0);const a=calme.matches?.5:t*1.300;for(let i=0;i<3;i++){const q=a+i*PI*2/3;P('#ffffff',172+Math.cos(q+1.500)*5,-192+Math.sin(q+1.500)*5,172+Math.cos(q)*76,-192+Math.sin(q)*76,172+Math.cos(q-1.500)*3,-192+Math.sin(q-1.500)*3)}C(172,-192,6,'#c7cdd8');
  for(const [x,c] of[[-150,'#e1476a'],[-128,'#2f6fb4'],[40,'#f2b430'],[62,'#5aa06a'],[86,'#6b54a8']])gens(x,c,{k:1.100});buisson(212,20);
 },
 ()=>{ // Bagneux, 2018-2020
  g.save();g.beginPath();g.rect(-520,-260,1040,260);g.clip();for(let x=-500;x<520;x+=100){R(x-9,-122,18,122,'#c9c3b8');P('#c9c3b8',x-32,-122,x+32,-122,x+9,-98,x-9,-98)}R(-520,-136,1040,16,'#ddd7cb');R(-520,-136,1040,3,'#f3eee3');
  const tx=calme.matches?-150:((t*95)%1500)-900;for(let i=0;i<4;i++){const x=tx+i*122;R(x,-174,118,37,'#f4f5f8',i===3?[6,16,4,4]:i===0?[16,6,4,4]:4);R(x,-152,118,7,'#0b4ea2');for(let k=0;k<5;k++){R(x+9+k*21.500,-168,16,13,'#33455f',2);if(nuit>.02){brut('#ffe3a0',nuit);g.fillRect(x+9+k*21.500,-168,16,13)}}C(x+22,-137,4,'#333845');C(x+96,-137,4,'#333845')}g.restore();
  R(-226,-116,236,116,'#c9764f');ombre(-226,-116,236,116,.2);P('#6b4a4a',-236,-114,-216,-140,0,-140,20,-114);fen(-212,-102,3,2,24,30,33,44,9);fen(-86,-102,3,2,24,30,33,44,12);R(-114,-150,22,34,'#c9764f');P('#6b4a4a',-118,-150,-103,-168,-88,-150);C(-103,-134,8,'#ffffff');L('#14161c',1.600,-103,-134,-103,-139);L('#14161c',1.600,-103,-134,-99,-132);
  F('#7a3f2a');g.beginPath();g.moveTo(-120,0);g.lineTo(-120,-34);g.arc(-103,-34,17,PI,0);g.lineTo(-86,0);g.fill();
  R(52,-88,168,88,'#e8ecef');ombre(52,-88,168,88,.14);R(44,-98,184,20,'#0a7a4b',3);texte('RÉPARATION PC',136,-83,14.500,'#ffffff');vitre(62,-68,106,68);R(178,-60,32,60,'#0a7a4b',2);
  for(const [x,c] of[[72,'#7fe0a4'],[106,'#5aa8f0'],[140,'#f2b430']]){R(x,-40,24,18,'#262a35',2);R(x+2.500,-37.500,19,13,c);R(x+9,-22,6,5,'#262a35')}R(66,-17,98,4,'#8a5b3c');gens(192,'#e8713c',{k:1.200});
 },
 ()=>{ // supermarché du samedi
  R(-224,-112,448,112,'#f3efe6');ombre(-224,-112,448,112,.14);R(-234,-140,468,32,'#d8322a',3);texte('INTERMARCHÉ',-70,-117,21,'#ffffff');R(96,-156,112,34,'#ffffff',5);texte('SAMEDI',152,-132,20,'#14161c');
  vitre(-206,-90,300,90);for(let j=0;j<3;j++){for(let i=0;i<27;i++)R(-200+i*10.600,-76+j*22,8,14-rnd(i+j*30)*4,['#e1251b','#f2b430','#3f9a5a','#2f6fb4','#e8713c','#ffffff'][(i*7+j*5)%6],1.500);R(-204,-62+j*22,294,2.400,'#6b7482')}
  for(const x of[-206,-131,-56,19,94])R(x-2,-92,4,92,'#5b6675');
  R(112,-76,96,76,'#c4cbd3');R(112,-76,96,76,'#8fb8cf');R(158,-76,3,76,'#5b6675');
  for(let i=0;i<6;i++){const x=70+i*15;L('#8b929e',2,x,-24,x+7,-10,x+30,-10,x+34,-22,x+3,-22);C(x+10,-3,3,'#262a35');C(x+27,-3,3,'#262a35')}
  gens(-160,'#e1251b',{k:1.300});gens(10,'#6b54a8',{k:1.250});
 },
 ()=>{ // Paris
  const im=(x,w,s)=>{const e=Math.round(w/30);R(x,-176,w,176,'#efe2c8');ombre(x,-176,w,176,.24);P('#67748c',x-3,-174,x+9,-222,x+w-9,-222,x+w+3,-174);P('#7d8aa2',x+4,-180,x+13,-218,x+w*.5,-218,x+w*.5,-180);R(x-3,-178,w+6,5,'#fbf3e2');
   for(let i=0;i<e;i++){const X=x+(i+.5)*w/e;R(X-6,-208,12,22,'#fbf3e2',[6,6,0,0]);R(X-3.500,-203,7,16,'#3f5878');if(nuit>0&&rnd(s+i)<.6){brut('#ffd98a',nuit);g.fillRect(X-3.500,-203,7,16)}}
   fen(x+w/e/2-7,-164,e,3,14,28,w/e,41,s);for(let j=0;j<3;j++){R(x,-136+j*41,w,2.500,'#3a4152');for(let k=0;k<w/6;k++)R(x+k*6,-144+j*41,1.300,9,'#3a4152')}
   for(const k of[.25,.7]){R(x+w*k,-240,20,20,'#c9764f');for(let i=0;i<3;i++)R(x+w*k+1.500+i*6,-247,4,8,'#a5563a')}};
  im(-216,148,3);im(-64,176,8);im(116,104,5);
  R(-60,-40,168,40,'#5d2a2a');vitre(-52,-34,152,34,'#e8c98a');for(let i=0;i<14;i++)P(i%2?'#ffffff':'#d8322a',-66+i*13,-42,-53+i*13,-42,-55+i*13.200,-24,-68+i*13.200,-24);
  for(const x of[-34,18,66]){L('#3a4152',2,x,0,x,-14);R(x-11,-16,22,3,'#ffffff',1.500)}gens(-14,'#2f6fb4',{k:1.150});gens(44,'#e1476a',{k:1.150});gens(-150,'#3f9a5a',{k:1.150});
  arbre(-196,92,0,['#5b8a44','#86a84e']);arbre(196,96,0,['#5b8a44','#86a84e']);
 },
 ()=>{ // Re-Saclay
  P('#e2b94e',-300,0,-240,-34,260,-34,320,0);for(let i=0;i<9;i++)L('#c99b36',2,-240+i*62,-34,-296+i*76,0);
  g.save();g.scale(1,.92);L('#f2b430',7,196,-8,196,-262);L('#f2b430',5,60,-244,262,-244);L('#f2b430',2.500,196,-276,72,-246);L('#f2b430',2.500,196,-276,256,-246);R(236,-242,24,16,'#5b6675');R(188,-250,18,14,'#39404f');const b=calme.matches?0:Math.sin(t*.7)*14;L('#39404f',1.500,96+b,-242,96+b,-196);R(80+b,-196,32,18,'#c9764f',2);g.restore();
  R(-206,-116,360,116,'#dfe5ea');ombre(-206,-116,360,116,.16);vitre(-198,-108,344,46,'#7fb0cc');vitre(-198,-54,344,54,'#7fb0cc');for(let i=0;i<36;i++)R(-198+i*9.800,-108,3,46,'#c48a55');for(let i=0;i<9;i++)R(-198+i*42,-54,3,54,'#ffffff');R(-214,-126,376,11,'#ffffff',2);
  for(let i=0;i<8;i++){const x=-190+i*20;C(x,-129,8,'#5fa65a')}texte('RE-SACLAY',70,-132,23,'#0b4ea2');
  gens(-120,'#e1251b',{k:1.200});gens(-96,'#39404f',{k:1.200});gens(100,'#f2b430',{k:1.200});
 },
 ()=>{ // Vincennes
  const cr=(x,w,y,c)=>{for(let i=0;i<w/12;i++)R(x+i*12,y-8,7,9,c)},p='#e8d6b4',s='#cdb68f';
  R(-230,-52,460,52,s);cr(-230,460,-52,s);R(-240,-74,34,74,p);cr(-240,34,-74,p);R(206,-74,34,74,p);cr(206,34,-74,p);
  R(-74,-214,148,214,p);ombre(-74,-214,148,214,.26);cr(-74,148,-214,p);for(const x of[-88,60]){R(x,-226,28,226,p);ombre(x,-226,28,226,.5);cr(x,28,-226,p);P('#5b6780',x-2,-234,x+14,-262,x+30,-234)}
  for(let j=0;j<4;j++)for(const x of[-34,18]){R(x,-196+j*46,16,26,'#5a5148',[8,8,0,0]);if(pos>8.4){brut('#ffd98a',rnd(j*3+x)<.7?1:.12);g.beginPath();g.roundRect(x,-196+j*46,16,26,[8,8,0,0]);g.fill()}}
  F('#6d5a42');g.beginPath();g.moveTo(-15,0);g.lineTo(-15,-20);g.arc(0,-20,15,PI,0);g.lineTo(15,0);g.fill();
  const m=-256;R(-3,m,2.500,-220-m,'#5b6675');P('#0b4ea2',0,m,34,m+8+Math.sin(t*3)*3,0,m+18);
  const y=calme.matches?0:Math.sin(t*.8)*5;L('#ffffff',1.500,160,-74,168,-168+y);nuage(170,-158+y,1.150,[255*amb[0]**.4,250*amb[1]**.4,245*amb[2]**.4],1);texte('Cloud 42',170,-171+y,19,'#0b4ea2');
  gens(-150,'#6b54a8',{k:1.200});gens(120,'#0a7a4b',{k:1.200});
 },
 ()=>{ // Noisy-le-Grand
  const c='#e9cdb0';R(-236,-150,86,150,'#d9b592');ombre(-236,-150,86,150,.4);fen(-226,-138,4,5,12,16,19,27,21);
  R(-128,-34,256,34,'#c9a07a');for(let i=0;i<8;i++){F('#4c3f52');g.beginPath();g.arc(-108+i*31,-14,10,PI,0);g.lineTo(-98+i*31,0);g.lineTo(-118+i*31,0);g.fill()}
  C(0,-142,122,c);F('#141c40',.14);g.beginPath();g.arc(0,-142,122,PI*.55,PI*1.450);g.fill();C(0,-142,104,'#f3dcc2');
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){const x=i*18,y=j*18;if(x*x+y*y<9000&&x*x+y*y>620){R(x-5.500,-142+y-6,11,12,'#4a5674',1.500);if(rnd(i*9+j*31)<.44+.5*hk){brut('#ffd98a',clamp(nuit*2));g.fillRect(x-5.500,-142+y-6,11,12)}}}
  C(0,-142,19,c);C(0,-142,11,'#4a5674');lueur(0,-142,46,[255,217,138],nuit*.7);
  R(154,-196,72,196,'#d9b592');ombre(154,-196,72,196,.4);fen(163,-184,3,7,13,15,20,26,33);gens(-60,'#f2b430',{k:1.200});gens(-36,'#2f6fb4',{k:1.200});gens(84,'#e1476a',{k:1.200});
 },
 ()=>{ // assurances sous la pluie
  R(-214,-246,120,246,'#5f7fa6');ombre(-214,-246,120,246,.36);fen(-204,-234,6,12,13,13,18.500,19,41,'#2c4468');
  R(-78,-186,150,186,'#7c90ad');ombre(-78,-186,150,186,.3);fen(-68,-174,7,8,14,14,20,21,55,'#2c4468');R(-30,-34,54,34,'#24324d');vitre(-26,-30,46,30);
  const e=11,h=19+e*19.500;R(92,-h,116,h,'#4f6d95');P('#4f6d95',92,-h,208,-h-24,208,-h);ombre(92,-h,116,h,.36);fen(101,12-h,6,e,12,13,18,19.500,63,'#2c4468');
  for(const [x,c,p] of[[-168,'#39404f','#e1251b'],[-116,'#8a6bb0','#f2c230'],[-6,'#2f6fb4','#ffffff'],[70,'#0a7a4b','#e8713c'],[152,'#6b4a4a','#3f9a5a']])gens(x+(calme.matches?0:Math.sin(t*.4+x)*12),c,{k:1.350,para:p});
 },
 ()=>{ // Pacifica : la dépanneuse
  buisson(-226,26,'#3f7d4c');peuplier(-190,150);peuplier(-158,122);peuplier(214,160);
  g.save();g.translate(-6,0);g.scale(1.050,1.050);R(-150,-40,216,10,'#8b929e',2);P('#8b929e',-150,-40,-176,-4,-166,-4,-138,-32);
  g.save();g.translate(-52,-40);petite(0,'#3f9a5a',.76);P('#2b6e40',50,-44,62,-56,74,-34,78,-13,58,-12);L('#ffffff',2,58,-50,66,-60);L('#ffffff',2,66,-44,78,-52);if(!calme.matches)for(let i=0;i<3;i++){const a=(t*.5+i/3)%1;C(64+a*12,-52-a*46,4+a*10,'#dfe5ea',.42*(1-a))}g.restore();
  F('#f2b430');g.beginPath();g.roundRect(68,-92,80,76,[10,26,8,4]);g.fill();P('#33455f',96,-84,126,-84,140,-56,96,-56);R(74,-48,70,7,'#ffffff');texte('SOS',84,-62,13,'#14161c');
  R(-150,-30,296,12,'#39404f',3);for(const x of[-112,-76,104]){C(x,-14,15,'#171a22');C(x,-14,7,'#c7cdd8')}
  const k=calme.matches?.6:(Math.sin(t*7)>0?1:.15);R(92,-101,20,10,'#e8713c',3);brut('#ffb347',k);g.fillRect(92,-101,20,10);lueur(102,-97,120,[255,170,70],k*(.18+.5*nuit));g.restore();
  P('#e1251b',176,0,193,-30,210,0);P('#ffffff',184,-5,193,-21,202,-5);gens(-196,'#f2c230',{k:1.300});gens(160,'#2f6fb4',{k:1.300});
 },
 ()=>{ // Brunoy : la banque
  R(-200,-118,400,118,'#e6dfd2');ombre(-200,-118,400,118,.16);fen(-188,-100,3,2,20,30,30,46,71);fen(108,-100,3,2,20,30,30,46,75);
  R(-104,-20,208,8,'#f6f1e6');R(-112,-12,224,12,'#d6cfc0');P('#f6f1e6',-112,-150,0,-198,112,-150);P('#d6cfc0',-88,-154,0,-190,88,-154);C(0,-168,11,'#0a7a4b');R(-108,-150,216,14,'#f6f1e6');
  R(-94,-136,188,116,'#b8ae9c');R(-20,-92,40,72,'#4b3a30',[20,20,0,0]);brut('#ffd98a',nuit*.9);g.beginPath();g.roundRect(-14,-84,28,64,[14,14,0,0]);g.fill();
  for(let i=0;i<6;i++){if(i===2||i===3)continue;const x=-90+i*33.200;R(x,-136,17,116,'#f6f1e6');ombre(x,-136,17,116,.4);R(x-3,-136,23,6,'#ffffff');R(x-3,-26,23,6,'#ffffff')}
  for(const x of[-64,-31,68])lueur(x,-30,86,[255,215,140],nuit*.5);texte('BANQUE',0,-139,11.500,'#0a5a39');
  gens(-150,'#39404f',{k:1.300});gens(140,'#6b54a8',{k:1.300});arbre(228,120);
 },
 ()=>{ // l'aire des applis
  for(const x of[-150,150]){R(x-9,-150,18,150,'#dfe5ea');ombre(x-9,-150,18,150,.4)}
  R(-240,-196,480,50,'#0b4ea2',6);R(-240,-152,480,8,'#f4f6fa');
  brut('#fff4cf',.35+.65*nuit);g.fillRect(-232,-144,464,4);const q=g.createLinearGradient(0,-140,0,0);q.addColorStop(0,`rgb(255 238 190 / ${.46*nuit})`);q.addColorStop(1,`rgb(255 238 190 / ${.08*nuit})`);g.fillStyle=q;g.beginPath();g.moveTo(-228,-140);g.lineTo(228,-140);g.lineTo(290,2);g.lineTo(-290,2);g.fill();
  imgs.forEach((m,i)=>{const x=-218+i*75,y=-226-(calme.matches?0:Math.abs(Math.sin(hk*8+i*.6))*22*hk);lueur(x+30,y+30,62,[255,240,200],.35*nuit);if(m.complete&&m.naturalWidth){g.save();g.beginPath();g.roundRect(x,y,60,60,14);g.clip();g.drawImage(m,x,y,60,60);g.restore()}});
  for(const [x,c] of[[-96,'#e1251b'],[0,'#0a7a4b'],[96,'#0b4ea2']]){R(x-15,-66,30,66,'#f4f6fa',5);R(x-15,-66,30,17,c,[5,5,0,0]);R(x-9,-44,18,13,'#24324d',2);L('#24324d',3,x+15,-40,x+23,-34,x+22,-10,x+16,-8)}
  if(large)petite(-194,'#5b8fd0',.6);petite(200,'#f2b430',.6,-1);gens(-48,'#e1476a',{k:1.350});gens(52,'#f2b430',{k:1.350});gens(130,'#8a6bb0',{k:1.350});
 }
];

/* ===== le temps qu'il fait, d'une étape à l'autre ===== */
// ciel haut, milieu, bas, lointain, collines, sol, lumière, nuit, étoiles
const K=[
 ['#4384c9','#a4cbe2','#ffdcb2','#a3bdd8','#7ea7b8','#86b45f',[1,.97,.9],0,0],
 ['#6c9fd0','#c2d9e7','#f9eadb','#b6cbde','#95b3c4','#b9cbb4',[1,.98,.97],0,0],
 ['#58abd0','#b4dde2','#eef7e4','#8cc4c8','#62aa80','#5bb05c',[.98,1,.97],0,0],
 ['#2487e0','#7cc4f4','#e2f4fc','#97cbe0','#8cbf78','#8cc653',[1,1,1],0,0],
 ['#2a82d6','#84c5f0','#e6f4f2','#98c4dc','#86b48a','#8fbd62',[1,1,.98],0,0],
 ['#3783cc','#98c9e6','#f5edd4','#9dbdd4','#8aa9a8','#a3b276',[1,.98,.94],0,0],
 ['#4384c4','#b0cfe0','#fbe5bd','#a9bccc','#94a8a8','#a5b070',[1,.96,.88],0,0],
 ['#4b7ec0','#c9c0b4','#ffd58e','#b9b0ac','#a49a9c','#b8ab94',[1,.91,.77],0,0],
 ['#4668ae','#dea588','#ffc276','#c79a92','#a17f88','#a9a45c',[1,.85,.69],0,0],
 ['#38468f','#d66f60','#ffa860','#b06a78','#7f5474','#8a8a4e',[.96,.74,.62],.12,0],
 ['#222d6d','#875078','#f28e64','#6f4676','#4c3a68','#7c8054',[.7,.57,.68],.55,.15],
 ['#1b2556','#33477c','#6d7faa','#3f5284','#2f3f6c','#8a909c',[.5,.54,.72],.8,0],
 ['#0f1a45','#1f3269','#425c98','#2a3d74','#203060','#6f8458',[.46,.51,.74],.95,.7],
 ['#0a1238','#16245c','#314a8a','#213268','#182650','#6f8458',[.41,.46,.69],1,1],
 ['#0a1032','#131e50','#283d7c','#1b2a5e','#142048','#4a4e59',[.36,.41,.64],1,1]
];
const N=K.length;
let pal={};
function lumiere(p){
 const i=clamp(Math.floor(p),0,N-2),f=clamp(p-i),a=K[i],b=K[i+1],m=n=>melange(hex(a[n]),hex(b[n]),f);
 pal={haut:m(0),mil:m(1),bas:m(2),loin:m(3),col:m(4),sol:'#'+m(5).map(v=>(v|0).toString(16).padStart(2,'0')).join('')};
 amb=melange(a[6],b[6],f);nuit=mix(a[7],b[7],f);pal.etoiles=mix(a[8],b[8],f);cache.clear();
 ombG=clamp((p-3.5)/2.500);ombD=1-ombG;
}

/* ===== la scène : plusieurs plans, chacun à sa vitesse ===== */
// lointain < tour Eiffel < panneaux (rapides, lents, rapides) < décors des étapes < bord de route < route et bornes
const LIEUX=[['Départ',2014.8],...$$('.stop').map((e,i)=>[$('.ville',e).textContent,[2014.95,2016.5,2017.6,2018.6,2019.7,2020.7,2021.3,2021.95,2023.6,2025.1,2025.85,2026.25,2026.7,2026.97][i]])];
const route=$('#route'),scene=$('#scene'),toile=$('canvas',scene),pin=toile.getContext('2d'),cartes=$$('[data-i]',scene);
const hud=$('.hud'),curseur=$('#curseur'),elAnnee=$('#annee'),elVille=$('#ville'),elKmh=$('#kmh'),elBruit=$('#bruit'),mot=$('#mot'),lire=$('#lecture');
let W=0,H=0,S=1,dpr=1,G=0,CX=0,SP=1200,seg=700,large=true,uW=0,uH=0,uG=0,uX=0,LC=0,LS=1;
let seg0=0,W0=0,H0=0,finesse=1,lenteur=16;
// pos : où l'on en est dans l'histoire (0 à 14). dist et vr : la route sous les roues, qui a sa propre inertie.
let pos=0,vpos=0,sens=1,vr=0,dist=0,acc=0,entree=0,klax=-9,dernier=0;
let anim=null,croisiere=false,elan=0,repos=0,glisse=false,doigt=false,tempo=0;
// temps passé sur chaque panneau en conduite automatique, selon la longueur du texte
const DUREE=cartes.map((c,i)=>i===0?4.6:i===N-1?6:clamp(3.4+c.textContent.trim().split(/\s+/).length*.19,7,10.5));

function mesure(){
 W=scene.clientWidth;H=scene.clientHeight;dpr=Math.max(.8,Math.min(2,devicePixelRatio||1)*finesse);toile.width=W*dpr;toile.height=H*dpr;
 large=W>=1060||W/H>1.4&&H<600;S=clamp(Math.min(H/800,W/(large?1020:600)),.44,1.6);
 G=H-hud.offsetHeight-14-(large?132:128)*S;CX=W*(large?.19:.27);
 uW=W/S;uH=H/S;uG=G/S;uX=CX/S;SP=Math.max(800,uW*.98);LC=uW*(large?.62:.57);
 if(!seg0||W!==W0||Math.abs(H-H0)>140){seg=H*.9;W0=W;H0=H}
 const haut0=scrollY,rap=seg0?seg/seg0:1;route.style.height=seg*(N-1)+H+'px';
 if(seg0&&Math.abs(rap-1)>.001&&haut0>route.offsetTop&&haut0<route.offsetTop+seg0*(N-1)){scrollTo(0,route.offsetTop+(haut0-route.offsetTop)*rap);yPose=scrollY}seg0=seg;
 cartes[0].style.width=large?Math.min(W>1500?860:700,W-44)+'px':'';
 LS=large?clamp(uW/1190,.8,1.4):clamp((uW-40)/540,.84,1.24);
 const tailles=cartes.map(c=>[c.offsetWidth,c.offsetHeight]),hm=Math.max(...tailles.slice(1).map(x=>x[1]));
 const y=clamp((G-264*S*LS-hm)*.52,14,H*.16);LS=Math.max(.5,Math.min(LS,(G-y-hm-6)/S/262));
 cartes.forEach((c,i)=>{const [w,h]=tailles[i];c._w=w;c._h=h;c._x=clamp(W*(large?.53:.5)-w/2,10,Math.max(10,W-w-10));c._y=i?y:clamp((G-196*S-h)*.5,14,H*.13);c.style.top=c._y+'px'});
}
const defil=()=>clamp((scrollY-route.offsetTop)/seg,0,N-1);
let yPose=-1; // dernière position posée par la conduite automatique
const cale=p=>{scrollTo(0,route.offsetTop+p*seg);yPose=scrollY};
// un panneau arrive vite, ralentit le temps d'être lu, puis repart
const placeCarte=(c,i)=>{const e=pos-i,a=Math.abs(e)*2,l=large?.085:.035;return c._x-Math.sign(e)*((W+c._w)/2+70)*(l*a+(1-l)*a**5)};
const lecture=()=>1-clamp((Math.abs(pos-Math.round(pos))-.24)/.22); // 1 : on lit, 0 : entre deux panneaux

function ciel(dec){
 let q=g.createLinearGradient(0,0,0,uG);q.addColorStop(0,css(pal.haut));q.addColorStop(.56,css(pal.mil));q.addColorStop(1,css(pal.bas));g.fillStyle=q;g.fillRect(0,0,uW,uG+40);
 if(pal.etoiles>0)for(let i=0;i<120;i++){const a=pal.etoiles*(.35+.65*Math.abs(Math.sin(t*.9+i)))*(1-rnd(i+60)*.5);brut('#ffffff',a);const r=.7+rnd(i+200)*1.200;g.fillRect(rnd(i)*uW,rnd(i+50)*uG*.86,r*1.500,r*1.500)}
 const p=dec/10,sx=uW*mix(large?.17:.27,.9,clamp(p)),sy=uG*(p<=1?.86-.72*Math.sin(PI*clamp(p)):.86+(p-1)*2.600),bas=1-Math.sin(PI*clamp(p));
 if(p<1.120){lueur(sx,sy,pal.halo||460,melange([255,250,225],[255,190,110],bas),.72);g.fillStyle=css(melange([255,252,236],[255,214,140],bas));g.beginPath();g.arc(sx,sy,mix(34,58,bas),0,7);g.fill()}
 if(dec>10.6){const k=clamp((dec-10.6)/3.4),mx=uW*mix(.05,large?.2:.8,k),my=uG*mix(.7,.17,k);lueur(mx,my,170,[190,205,255],.3*k);g.fillStyle=css([246,240,220],k**.4);g.beginPath();g.arc(mx,my,27,0,7);g.fill();g.fillStyle=css([214,206,184],k*.6);for(const [a,b,r] of[[-8,-6,6],[9,5,4.500],[-3,11,3.500]]){g.beginPath();g.arc(mx+a,my+b,r,0,7);g.fill()}}
 const cn=melange([255,255,255],pal.bas,.3+.3*nuit),L0=uW+520;
 for(let i=0;i<8;i++){const x=((rnd(i+3)*L0-pos*SP*(.035+rnd(i)*.04)-t*(3+rnd(i)*4))%L0+L0)%L0-260;const k=.65+rnd(i+9)*.95;if(pal.halo&&large&&x-70*k<uW*.44)continue;nuage(x,46+rnd(i+20)*uG*.5+(pal.halo&&!large?150:0),k,cn,(.9-.62*nuit)*(.55+.45*rnd(i+4))*(pal.halo?.6:1))}
}
const nuitFin=[27,32,57];
const relief=(k,h,b,c,s)=>{const o=pos*SP*k;g.fillStyle=css(c);g.beginPath();g.moveTo(0,uG+10);for(let x=0;x<=uW+16;x+=16){const m=(x+o)*.0042*s;g.lineTo(x,uG-b-h*(.5+.5*Math.sin(m)*.6+.25*Math.sin(m*2.300+1.7)+.12*Math.sin(m*5.100)))}g.lineTo(uW+16,uG+10);g.fill()};
const TU=230, km=.42;
function plan(){ // le paysage du milieu, différent selon la région
 const o=pos*SP*km-uW*.5,A=pal.col,B=melange(A,pal.bas,.3),O=melange(A,[24,30,70],.2),f=(x,y,w,h,c)=>{g.fillStyle=css(c);g.fillRect(x,uG-y,w,h)};
 const lum=(x,y,nx,ny,w,h,gx,gy,s)=>{if(nuit<=.05){g.fillStyle=css(melange(A,pal.haut,.35),.55);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)g.fillRect(x+i*gx,uG-y+j*gy,w,h)}else for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(rnd(s+i*3.1+j*7.7)<.42+.4*hk){brut('#ffd98a',clamp(nuit*1.6)*.8);g.fillRect(x+i*gx,uG-y+j*gy,w,h)}};
 const boule=(x,r,c)=>{g.fillStyle=css(c);g.beginPath();g.arc(x,uG-r*.72,r,0,7);g.fill()};
 for(let j=Math.floor(o/TU)-1;j<=Math.ceil((o+uW)/TU);j++){
  const x=j*TU-o,r=clamp(Math.round(j*TU/(SP*km)),0,14),a=rnd(j+500);
  if([0,1,4,6,13].includes(r)){
   for(let i=0;i<3;i++){const X=x+i*78+rnd(j*3+i)*16,w=50+rnd(j*5+i)*16,h=30+rnd(j*7+i)*16;f(X,h,w,h,B);g.fillStyle=css(O);g.beginPath();g.moveTo(X-6,uG-h);g.lineTo(X+w*.28,uG-h-23);g.lineTo(X+w*.72,uG-h-23);g.lineTo(X+w+6,uG-h);g.fill();f(X+w*.66,h+31,7,13,O);lum(X+8,h-9,2,1,9,11,w-27,1,j*9+i)}
   boule(x+66+a*20,19+a*10,A);boule(x+214,24+a*8,O);if(r===4)for(let i=0;i<2;i++){f(x+20+i*110,112+a*20,52,120,B);lum(x+26+i*110,104+a*20,4,6,7,8,11,16,j+i)}
  }else if(r===2){
   f(x-1,36,TU+2,40,[70,150,180]);g.fillStyle='rgb(255 255 255 / .5)';for(let i=0;i<4;i++)g.fillRect(x+rnd(j*4+i)*TU+Math.sin(t+i)*5,uG-30+rnd(i+j)*16,26,1.600);
   if(a>.35){g.fillStyle=css(A);g.beginPath();g.ellipse(x+120,uG+16,150+a*40,46+a*52,0,0,7);g.fill();g.fillStyle=css(B);g.beginPath();g.ellipse(x+80,uG+20,96,46+a*28,0,0,7);g.fill()}
  }else if(r===3||r===8){
   g.fillStyle=css(B);g.beginPath();g.ellipse(x+110,uG+22,210,64,0,0,7);g.fill();for(let i=0;i<5;i++){g.fillStyle=css(melange([238,200,96],A,.24+(i%2)*.24),.85);g.beginPath();g.moveTo(x+i*46,uG);g.lineTo(x+20+i*38,uG-36);g.lineTo(x+44+i*38,uG-36);g.lineTo(x+40+i*46,uG);g.fill()}
   if(j%3===0){f(x+96,52,46,40,O);f(x+82,78,20,66,B);g.fillStyle=css(O);g.beginPath();g.moveTo(x+79,uG-78);g.lineTo(x+92,uG-122);g.lineTo(x+105,uG-78);g.fill()}else if(j%3===1&&r===8){f(x+100,96,9,96,B);g.fillStyle=css(B);g.beginPath();g.ellipse(x+104,uG-98,25,16,0,0,7);g.fill()}else boule(x+150,20+a*10,O);
  }else if(r===5||r===10){
   for(let i=0;i<3;i++){const h=78+rnd(j*3+i)*86,w=54+rnd(j+i)*18;f(x+i*77,h,w,h+4,i%2?A:B);lum(x+i*77+7,h-8,4,h/17|0,7,8,(w-14)/3.600,16,j*5+i)}boule(x+68,20,O);
  }else if(r===7){
   for(let i=0;i<3;i++){const h=64+rnd(j*3+i)*20;f(x+i*77,h,78,h+4,B);g.fillStyle=css(O);g.beginPath();g.moveTo(x+i*77,uG-h);g.lineTo(x+i*77+7,uG-h-22);g.lineTo(x+i*77+70,uG-h-22);g.lineTo(x+i*77+77,uG-h);g.fill();f(x+i*77+16,h+35,14,15,A);f(x+i*77+52,h+33,10,13,A);lum(x+i*77+9,h-9,4,3,8,12,16,19,j*5+i)}
  }else if(r===9||r===14){for(let i=0;i<6;i++)boule(x+i*40,30+rnd(j*6+i)*24,i%2?A:O)}
  else{for(let i=0;i<4;i++){const h=96+rnd(j*4+i)*150,w=40+rnd(j+i*2)*20;f(x+i*58,h,w,h+4,i%2?A:B);if(rnd(j+i)>.7)f(x+i*58+w/2-1.500,h+26,3,27,A);lum(x+i*58+6,h-8,3,h/15|0,8,7,(w-12)/2.700,14,j*7+i)}}
 }
}

/* ----- la tour Eiffel, sur son propre plan, lente et loin ----- */
function eiffel(x,h){
 const k=h/300,A=melange([92,64,58],pal.bas,.16+.1*nuit),C1=melange(A,pal.bas,.42),B=melange(A,[30,22,50],.3);
 g.save();g.translate(x,uG);g.scale(k,k);
 lueur(0,-150,250,melange(pal.bas,[255,240,200],.5),.42);
 g.fillStyle=css(A);g.beginPath();
 g.moveTo(-60,6);g.bezierCurveTo(-48,-20,-39,-38,-34,-54);g.bezierCurveTo(-27,-74,-22,-90,-19.500,-107);g.bezierCurveTo(-13,-140,-8,-190,-4.500,-250);g.lineTo(-3,-250);g.lineTo(-1.300,-284);g.lineTo(1.300,-284);g.lineTo(3,-250);g.lineTo(4.500,-250);
 g.bezierCurveTo(8,-190,13,-140,19.500,-107);g.bezierCurveTo(22,-90,27,-74,34,-54);g.bezierCurveTo(39,-38,48,-20,60,6);
 g.lineTo(35,6);g.bezierCurveTo(33,-22,20,-41,0,-41);g.bezierCurveTo(-20,-41,-33,-22,-35,6);g.closePath();
 g.moveTo(-17,-60);g.lineTo(17,-60);g.lineTo(9.500,-101);g.lineTo(-9.500,-101);g.closePath();
 g.moveTo(-7.500,-114);g.lineTo(7.500,-114);g.lineTo(2.200,-166);g.lineTo(-2.200,-166);g.closePath();g.fill('evenodd');
 // croisillons
 g.strokeStyle=css(C1,.75);g.lineWidth=1.150;g.lineCap='butt';g.beginPath();
 const bord=y=>y>-54?mix(34,60,((y+54)/60)**1.250):y>-107?mix(19.500,34,((y+107)/53)**1.150):mix(4,19.500,((y+250)/143)**1.700),dedans=y=>y>-41?mix(20,35,(y+41)/47):y>-60?y+60:y>-101?mix(9.500,17,(y+101)/41):y>-114?6:y>-166?mix(2.200,7.500,(y+166)/52):0;
 for(const s of[-1,1]){for(let y=2;y>-240;){const d=y>-54?13:y>-107?11:Math.max(6,bord(y)*1.100),y2=Math.max(-246,y-d);if(!(y<=-54&&y>-60||y<=-101&&y>-114)){g.moveTo(s*bord(y),y);g.lineTo(s*dedans(y2),y2);g.moveTo(s*dedans(y),y);g.lineTo(s*bord(y2),y2)}y=y2}}
 g.stroke();
 // étages, sommet, arche
 g.fillStyle=css(B);g.fillRect(-37,-61,74,8);g.fillRect(-22,-114,44,7);g.fillRect(-6.500,-255,13,6);g.fillRect(-.9,-300,1.800,18);
 g.fillStyle=css(C1);g.fillRect(-37,-61,74,1.800);g.fillRect(-22,-114,44,1.600);g.fillRect(-6.500,-255,13,1.500);
 g.strokeStyle=css(C1,.9);g.lineWidth=2;g.beginPath();g.moveTo(-33,2);g.bezierCurveTo(-31,-22,-19,-38,0,-38);g.bezierCurveTo(19,-38,31,-22,33,2);g.stroke();
 // elle scintille quand le soir arrive
 const sc=clamp((pos-6.95)*3);if(sc>0)for(let i=0;i<70;i++){const n=calme.matches?i:Math.floor(t*7+rnd(i)*9),v=rnd(i*3.7+n);if(v<.55)continue;const y=-rnd(i+n*.37)*282,q=bord(Math.min(2,y)),xx=(rnd(i*1.9+n)*2-1)*q;if(y>-41&&Math.abs(xx)<dedans(y))continue;brut('#fff6d8',sc*(v-.5)*2);g.beginPath();g.arc(xx,y,1.700,0,7);g.fill()}
 g.restore()}
const tour=()=>{const e=pos-7.050;if(e>-.75&&e<1.250)eiffel(uW*(.79-e*.72),large?Math.min(440,uG*.8):Math.min(350,uG*.52))};

function fete(){ // fin 2026 : feux d'artifice au-dessus de l'aire
 const f=clamp((pos-13.450)/.5);if(!f||calme.matches)return;const co=['#ff5a4c','#ffd257','#7fc0ff','#c4f34c','#ffffff'];
 for(let i=0;i<4;i++){const d=3.400,k=t/d+i*.27,c=Math.floor(k),a=(k-c)*d-.7,s=c*7+i*31,x=uW*(large?[.09,.62,.78,.93][i]:[.16,.4,.68,.88][i])+(rnd(s)-.5)*90,y=uG*(large?.14+rnd(s+1)*.2:.05+rnd(s+1)*.1),col=co[(c+i*2)%5];
  if(a<0){const q=1+a/.7;brut(col,f*.8*q);g.fillRect(x-1.200,mix(uG*.8,y,1-(1-q)**2),2.400,13);continue}
  const o=1-(1-clamp(a/1.500))**3,al=f*clamp((2.200-a)*1.300);if(al<=0)continue;lueur(x,y,150*o,hex(col),.3*al);
  for(let j=0;j<34;j++){const an=j*2.399,q=(j%2?1:.62)*(74+rnd(s+2)*30)*o,X=x+Math.cos(an)*q,Y=y+Math.sin(an)*q+a*a*15;brut(j%5?col:'#ffffff',al*(.8+.2*Math.sin(t*9+j)));g.beginPath();g.arc(X,Y,3.200*(1.250-o*.45),0,7);g.fill()}}
}

/* ----- le bord de route : des objets semés au fil de l'eau ----- */
const BORD=['RRPB','SNSN','MBMM','RTPT','RPRB','LRLB','LRPL','LALA','PCPB','LRRB','LRLB','LLB','LPLP','LRLR','L'];
let proches=[],graine=0;
const seme=x=>{const n=++graine,r=BORD[clamp(Math.round(pos+sens*.12),0,14)];return{x,k:r[Math.floor(rnd(n*1.3)*r.length)],n,h:78+rnd(n+.5)*58}};
function semis(dx){
 for(const o of proches)o.x-=dx;proches=proches.filter(o=>o.x>-330&&o.x<uW+330);
 const pasS=()=>(enVoiture?300:210)+rnd(graine+.3)*260;
 if(!proches.length)for(let x=-120;x<uW+260;x+=pasS())proches.push(seme(x));
 let d=proches.reduce((a,o)=>Math.max(a,o.x),-1e9),q=proches.reduce((a,o)=>Math.min(a,o.x),1e9);
 while(d<uW+240)proches.push(seme(d+=pasS()));while(q>-240)proches.push(seme(q-=pasS()));
}
function objet(o){
 g.save();g.translate(o.x,uG+9);const h=o.h;
 switch(o.k){
  case'R':arbre(0,h,0,pos>6.5?['#5b8a44','#86a84e']:undefined);if(o.n%2)buisson(36,13);break;
  case'P':peuplier(0,h*1.400);break;
  case'B':buisson(0,20+h*.08);buisson(52,14);break;
  case'S':sapin(0,h*1.200,1);break;
  case'N':arbre(0,h,1,['#7f9a86','#a9bfae']);break;
  case'M':for(let i=0;i<13;i++){R(i*18-110,-14,17,14,['#a3a7a6','#8f9594','#b4b7b3'][i%3],3);if(i%4<3)R(i*18-102,-23,17,10,['#b4b7b3','#a3a7a6','#8f9594'][i%3],3)}break;
  case'T':for(let i=0;i<9;i++){const x=i*19-76,y=-34-rnd(o.n+i)*20;L('#4f8a3e',2.600,x,2,x,y);E(x+5,y*.45,6,3,'#5f9a48');for(let k=0;k<8;k++){const a=k*PI/4;E(x+Math.cos(a)*6.500,y+Math.sin(a)*6.500,3.600,3.600,'#f6c22d')}C(x,y,5,'#6b4326')}break;
  case'A':R(-16,-3,32,4,'#4a5266',1);arbre(0,h*1.100,0,['#5b8a44','#8bab50']);break;
  case'C':for(let i=0;i<3;i++){const x=i*40;P('#e8713c',x-9,0,x-2.500,-27,x+2.500,-27,x+9,0);R(x-6.200,-13,12.400,5,'#ffffff');R(x-13,-2,26,3.500,'#e8713c',1)}break;
  case'L':L('#4a5266',5,0,5,0,-172,10,-186,40,-188);R(30,-191,26,6,'#4a5266',3);
   if(nuit>.05){brut('#ffe2a0',nuit);g.fillRect(32,-186,22,3);const q=g.createLinearGradient(0,-184,0,54);q.addColorStop(0,`rgb(255 226 160 / ${.3*nuit})`);q.addColorStop(1,'rgb(255 226 160 / 0)');g.fillStyle=q;g.beginPath();g.moveTo(32,-183);g.lineTo(54,-183);g.lineTo(128,54);g.lineTo(-42,54);g.fill()}
 }
 g.restore()}
function fils(){ // la ligne électrique de la campagne
 const a=clamp((2.7-pos)*2.500);if(!a)return;g.save();g.globalAlpha=a;const m=560,o=((dist%m)+m)%m;
 for(let x=-o-m+110;x<uW+m;x+=m){R(x-3,uG-170,6,182,'#7a5a45');R(x-22,uG-164,44,5,'#7a5a45');for(const d of[-18,18]){g.strokeStyle=T('#2b3044',.7);g.lineWidth=1.300;g.beginPath();g.moveTo(x+d,uG-166);g.quadraticCurveTo(x+d+m/2,uG-134,x+d+m,uG-166);g.stroke()}}g.restore()}

/* ----- ce qui n'arrive qu'une fois : départ, arche du permis, radar, bornes ----- */
const ARCHE=3.45,RADAR=8.500;
let evts=[],bascule=null,fumee=-9;
const an=p=>{const k=clamp(Math.floor(p),0,N-2);return mix(LIEUX[k][1],LIEUX[k+1][1],p-k)};
const present=k=>evts.find(e=>e.k===k);
const entre=(k,d,plus={})=>evts.push({k,x:d>0?uW+190:-190,...plus});
function evenements(av,dx){
 const xv=uX,avance=pos-av;
 for(const e of evts){const x0=e.x;e.x-=dx*(e.k==='borne'?1.150:1);
  if(e.k==='arche'){const seuil=xv+Math.sign(dx||1)*86;if((x0-seuil)*(e.x-seuil)<=0&&x0!==e.x){const v=dx>0;if(v!==enVoiture&&!bascule){bascule={t:t,v};fumee=t}}}
  if(e.k==='radar'&&(x0-xv)*(e.x-xv)<=0&&x0!==e.x){const s=kmh();if(s>130){const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');vibre(80);dis(`Flashé à ${s} km/h\u00a0! Lève le pied.`,3200)}}}
 evts=evts.filter(e=>e.x>-420&&e.x<uW+420);
 if(bascule&&t-bascule.t>.14){enVoiture=bascule.v;if(bascule.v)dis('Permis en poche, en voiture\u00a0!');bascule=null}
 // l'arche se présente un peu avant, pour croiser le perso au bon moment
 const av0=clamp((uW+190-uX)/Math.max(320,Math.abs(vr))*Math.abs(vpos),.02,.4);
 if(!present('arche')&&!bascule){if(sens>0&&!enVoiture&&pos>=ARCHE-av0)entre('arche',1);else if(sens<0&&enVoiture&&pos<=ARCHE+av0)entre('arche',-1)}
 if(avance&&(av-RADAR)*(pos-RADAR)<=0&&!present('radar'))entre('radar',sens);
 if(pos<.25&&sens<0&&!present('depart'))entre('depart',-1);
 const a0=Math.floor(an(av)),a1=Math.floor(an(pos));if(a1!==a0&&Math.abs(a1-a0)<13)for(let i=0;i<Math.abs(a1-a0);i++){const f=evts.filter(e=>e.k==='borne'&&(sens>0?e.x>uW-150:e.x<150));if(f.length<3)entre('borne',sens,{an:sens>0?a0+1+i:a0-i,x:sens>0?Math.max(uW+60,...f.map(e=>e.x+180)):Math.min(-60,...f.map(e=>e.x-180))})}
}
function borne(x,y,an){E(x,y+1,26,5,'#10131f',.25);F('#f4f3ec');g.beginPath();g.moveTo(x-21,y);g.lineTo(x-21,y-34);g.arc(x,y-34,21,PI,0);g.lineTo(x+21,y);g.fill();F('#e1251b');g.beginPath();g.moveTo(x-21,y-30);g.lineTo(x-21,y-34);g.arc(x,y-34,21,PI,0);g.lineTo(x+21,y-30);g.fill();ombre(x-21,y-46,42,46,.2);texte(an,x,y-11,16,'#14161c')}
function oiseau(x,y,i){const d=t-klax,vol=d<4.500?Math.min(d,4.500):0,X=x+vol*(90+i*26),Y=y-vol*(70+i*13)-(vol?6:0);F('#1f2538');
 if(vol&&!calme.matches){const b=Math.sin(t*19+i)*8;g.beginPath();g.moveTo(X-11,Y-b);g.quadraticCurveTo(X-4,Y-3,X,Y);g.quadraticCurveTo(X+4,Y-3,X+11,Y-b);g.quadraticCurveTo(X+4,Y+3,X,Y+3);g.quadraticCurveTo(X-4,Y+3,X-11,Y-b);g.fill();return}
 g.beginPath();g.ellipse(X,Y-6,8,5.200,-.35,0,7);g.fill();g.beginPath();g.arc(X+6,Y-11,3.600,0,7);g.fill();P('#1f2538',X-6,Y-6,X-15,Y+1,X-6,Y-3);P('#f2a03c',X+9,Y-12,X+14,Y-10.500,X+9,Y-9.500);L('#1f2538',1.300,X,Y-2,X,Y+1)}
function arche(x){const y=uG+22,b=140,h=248;g.lineCap='butt';
 for(let i=0;i<26;i++){const q=PI+i*PI/26;g.strokeStyle=T(i%2?'#ffffff':'#e1251b');g.lineWidth=38;g.beginPath();g.ellipse(x,y-96,b,h-120,0,q-.004,q+PI/26+.004);g.stroke()}
 for(const s of[-1,1])for(let i=0;i<4;i++)R(x+s*b-19,y-96+i*24,38,24.500,i%2?'#e1251b':'#ffffff');F('#141c40',.12);g.fillRect(x-b+5,y-96,14,96);g.fillRect(x+b+5,y-96,14,96);
 R(x-92,y-h-16,184,52,'#ffffff',9);R(x-87,y-h-11,174,42,'#0b4ea2',6);texte('PERMIS B',x,y-h+20,29,'#ffffff')}
function radar(x){R(x-3,uG-52,6,62,'#5b6675');R(x-19,uG-92,38,46,'#c7cdd8',5);R(x-14,uG-86,28,16,'#262a35',3);C(x-5,uG-78,5,'#5aa8f0');C(x+8,uG-78,3,'#e1251b');R(x-14,uG-65,28,13,'#f2c230',2);
 R(x-133,uG-70,4,80,'#8b929e');R(x-164,uG-128,66,62,'#ffffff',6);R(x-160,uG-124,58,54,'#0b4ea2',4);L('#ffffff',4,x-146,uG-84,x-131,uG-102,x-118,uG-84);C(x-131,uG-110,5,'#ffffff')}

/* ----- la chaussée et le talus ----- */
function chaussee(){
 const y=uG+12,h=88;
 R(0,uG-1,uW,18,pal.sol);R(0,y+2,uW,h,'#4a4e59');F('#ffffff',.035);g.fillRect(0,y+2,uW,h*.42);R(0,y+7,uW,3.200,'#eceae2');R(0,y+h-6,uW,3.200,'#eceae2');
 // les tirets s'étirent avec la vitesse, comme un flou de mouvement
 const pasT=88,fl=clamp(Math.abs(vr)/60*.75-2,0,44),o=((dist%pasT)+pasT)%pasT;F('#f4f3ec',44/(44+fl));for(let x=-o-pasT;x<uW+pasT;x+=pasT)g.fillRect(x-fl/2,y+h*.47,44+fl,4);
 const d=present('depart');if(d)for(let i=0;i<2;i++)for(let j=0;j<8;j++)R(d.x+i*10,y+10+j*8.500,10,8.500,(i+j)%2?'#14161c':'#ffffff');
}
function talus(){
 const y=uG+102,o=dist*1.080;R(0,y-1,uW,uH-y+2,pal.sol);F('#10183a',.13);g.fillRect(0,y-1,uW,uH-y+2);
 const neige=clamp(1.300-Math.abs(pos-1.05)/.5),ville=clamp((1.100-Math.abs(pos-7)*1.600))+clamp((pos-10.2)*1.500),al=clamp(1-ville)*(1-clamp((Math.abs(vr)-900)/900)*.5),fleurs=clamp(3.7-pos)*(1-neige);
 if(al>.02){const v='#'+melange(hex('#5f8f4a'),hex('#eef3f2'),neige).map(c=>(c|0).toString(16).padStart(2,'0')).join('');g.globalAlpha=al;for(let k=Math.floor(o/33);k*33<o+uW;k++){const x=k*33-o+rnd(k)*20,h=7+rnd(k+3)*9;L(v,2.200,x-4,y+2,x-7,y-h*.7);L(v,2.200,x,y+2,x,y-h);L(v,2.200,x+4,y+2,x+7,y-h*.8);if(fleurs>.1&&k%4===0)C(x,y-h-2,3.400*fleurs,['#ffffff','#f2c230','#e1476a'][Math.abs(k)%3])}g.globalAlpha=1}
 for(const e of evts)if(e.k==='borne')borne(e.x,y+24,e.an);
}
function meteo(){
 const n=clamp(1-Math.abs(pos-1.05)/.62),p=clamp(1.25-Math.abs(pos-11)/.72);if(calme.matches)return;
 if(n>0)for(let i=0;i<110;i++){const v=34+rnd(i)*40,x=((rnd(i+7)*(uW+80)+Math.sin(t*.9+i)*18-pos*SP*.5-t*14)%(uW+80)+uW+80)%(uW+80)-40,y=(rnd(i+30)*uH+t*v)%(uG+84);brut('#ffffff',n*.92);g.beginPath();g.arc(x,y,1.500+rnd(i+90)*2.300,0,7);g.fill()}
 if(p>0){g.strokeStyle=css([205,222,250],.42*clamp(p));g.lineWidth=1.500;g.beginPath();for(let i=0;i<150;i++){const x=((rnd(i+7)*(uW+200)-pos*SP*.6-t*170)%(uW+200)+uW+200)%(uW+200)-60,y=(rnd(i+30)*uH+t*(760+rnd(i)*260))%(uG+96);g.moveTo(x,y);g.lineTo(x-5,y+21)}g.stroke();
  g.strokeStyle=css([205,222,250],.5*clamp(p));for(let i=0;i<16;i++){const k=(t*2.200+rnd(i))%1,x=rnd(i+Math.floor(t*2.200+rnd(i))*3)*uW;g.globalAlpha=1-k;g.beginPath();g.ellipse(x,uG+24+rnd(i+5)*66,k*13,k*4,0,0,7);g.stroke()}g.globalAlpha=1}
}
function vehicule(){
 const en=calme.matches?0:(1-clamp(entree/1.700))**3*(uX+130),x=uX+clamp(vr*.016,-24,30)-en,y=uG+74,r=dist-en,sec=calme.matches?0:Math.sin(dist*.05)*clamp(Math.abs(vr)/900)*1.300;
 const s=hk>.02?-Math.abs(Math.sin((t-klax)*17))*7*hk:0;flou=enVoiture?clamp((Math.abs(vr)-760)/620):0;
 g.save();g.translate(x,y+s+sec);g.scale(1.200,1.200);
 if(!enVoiture)velo(r/36,hk);else{g.rotate(clamp(-acc*.0000300,-.026,.026));if(Math.abs(vr)>160&&!calme.matches)for(let i=0;i<5;i++){const a=((dist/190+i/5)%1+1)%1;C(-104-a*62,-14-a*15,3+a*10,'#ffffff',.26*(1-a)*clamp(Math.abs(vr)/1100))}auto(r/21.6,{signe:hk})}
 g.restore();
 const e=(t-fumee)/.95;if(e>=0&&e<1){const o=clamp(e*7),f=clamp((1-e)*1.700);for(let i=0;i<16;i++){const a=i*2.399,q=e*105;C(x+Math.cos(a)*(q+16+rnd(i)*58)*o-e*60,y-62+Math.sin(a)*(q*.7+rnd(i+4)*50)*o,(30+rnd(i+8)*30)*o*(1-e*.35),i%3?'#ffffff':'#e9eef6',f)}}
 if(hk>.02){g.strokeStyle=css([255,255,255],hk*.95);g.lineWidth=5;g.lineCap='round';const e=t-klax,hx=x+(enVoiture?128:62),hy=y-(enVoiture?62:108);for(let i=0;i<3;i++){const q=16+i*17+(e*70)%17;g.globalAlpha=clamp(1.300-q/75);g.beginPath();g.arc(hx,hy,q,-.6,.6);g.stroke()}g.globalAlpha=1}
 // traits de vitesse
 const v=clamp((Math.abs(vr)-1250)/700);if(v>0&&!calme.matches){g.strokeStyle=css([255,255,255],v*.4);g.lineWidth=2.500;g.beginPath();for(let i=0;i<9;i++){const l=90+rnd(i)*170,X=uW+l-((dist*1.500+rnd(i+2)*2600)%(uW+2*l)+uW+2*l)%(uW+2*l),Y=uG-150+rnd(i+5)*230;g.moveTo(X,Y);g.lineTo(X+l,Y)}g.stroke()}
}

function peins(){
 g=pin;const u=dpr*S;g.setTransform(u,0,0,u,0,0);lumiere(pos);
 ciel(pos);relief(.07,56,56,melange(pal.loin,pal.bas,.42),1);relief(.16,44,24,pal.loin,1.700);tour();
 // pieds des panneaux : loin derrière, ils disparaissent derrière les maisons
 cartes.forEach((c,i)=>{const x=placeCarte(c,i)/S,w=c._w/S;if(x>uW+20||x+w<-20)return;const y=(c._y+c._h-6)/S;for(const k of i?[.16,.84]:[.12,.88]){R(x+w*k-5,y,10,uG-y+5,'#aab1bd');R(x+w*k-5,y,3.500,uG-y+5,'#dfe4ea')}});
 fete();plan();
 {const q=g.createLinearGradient(0,uG-150,0,uG);q.addColorStop(0,css(pal.bas,0));q.addColorStop(1,css(pal.bas,.42-.2*nuit));g.fillStyle=q;g.fillRect(0,uG-150,uW,156)}
 // le champ, puis le décor de l'étape
 R(0,uG-17,uW,22,pal.sol);g.fillStyle=css(pal.bas,.2*(1-nuit*.6));g.fillRect(0,uG-17,uW,17);
 for(let i=1;i<N;i++){const x=(i-pos)*SP+LC;if(x<-330*LS||x>uW+330*LS)continue;g.save();g.translate(x,uG-9);g.scale(LS,LS);D[i]();g.restore()}
 const c0=cartes[0],bx=placeCarte(c0,0)/S;if(bx+c0._w/S>-60||t-klax<5)[.07,.115,.19,.8,.93].forEach((k,i)=>oiseau(bx+c0._w/S*k,c0._y/S-1,i));
 fils();for(const o of proches)objet(o);for(const e of evts)if(e.k==='radar')radar(e.x);
 chaussee();for(const e of evts)if(e.k==='arche')arche(e.x);vehicule();talus();meteo();
}

const kmh=()=>Math.round(Math.abs(vr)*(enVoiture?.068:.04));
let tmot=0;
function dis(m,d=2600){mot.textContent=m;mot.classList.add('on');clearTimeout(tmot);tmot=setTimeout(()=>mot.classList.remove('on'),d)}
const ICL={joue:'<path d="M7 4.500v15a1.300 1.300 0 0 0 2 1.100l12-7.500a1.300 1.300 0 0 0 0-2.200L9 3.400a1.300 1.300 0 0 0-2 1.100z"/>',pause:'<rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/>',encore:'<path d="M12 4a8 8 0 1 1-7.700 5.800" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/><path d="M12.500 0v8.400L6.600 4.200z"/>'};
let icl='';
function tableau(){
 const i=Math.round(pos),pres=Math.abs(pos-i)<.4,a=Math.floor(an(pos));
 if(elAnnee.textContent!=a)elAnnee.textContent=a;
 const v=pos<.04&&!croisiere?(W>520?'Appuie sur lecture pour rouler':'Prêt à rouler ?'):(pres||W<520?'':'vers ')+LIEUX[pres?i:clamp(sens>0?Math.ceil(pos):Math.floor(pos),0,N-1)][0];if(elVille.textContent!==v)elVille.textContent=v;
 const s=kmh();if(elKmh.textContent!=s)elKmh.textContent=s;
 if(!glisse)curseur.value=pos;curseur.setAttribute('aria-valuetext',LIEUX[i][0]+', '+a);
 $('#prec').disabled=pos<.05;
 const k=croisiere?'pause':pos>N-1.02?'encore':'joue';if(k!==icl){icl=k;lire.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor">${ICL[k]}</svg>`;lire.setAttribute('aria-label',{joue:'Rouler tout seul',pause:'Pause',encore:'Refaire la route'}[k])}
 lire.classList.toggle('appel',!croisiere&&pos<.05);
 const b=enVoiture?'Klaxon':'Sonnette';if(elBruit.textContent!==b)elBruit.textContent=b;
 cartes.forEach((c,i)=>{const x=placeCarte(c,i),vu=x<W+30&&x+c._w>-30;if(vu)c.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;if(c._vu!==vu){c._vu=vu;if(!vu)c.style.transform='translate3d(-3000px,0,0)';if(!i)c.inert=!vu}});
}

/* ----- la conduite ----- */
const enRoute=()=>scrollY<route.offsetTop+seg*(N-1)+H*.3;
const coupe=()=>{anim=null;if(croisiere){croisiere=false;elan=0}};
function va(i,d){i=clamp(i,0,N-1);if(calme.matches){cale(i);return}const e=Math.abs(i-pos);if(e<.004)return;yPose=scrollY;anim={de:pos,a:i,t0:performance.now(),d:d||(e<=1.300?900+1000*e:Math.min(5600,1700+560*e))}}
function demarre(){audio();if(pos>N-1.02){va(0,calme.matches?0:3600)}croisiere=true;tempo=0;elan=0;yPose=scrollY;if(!enVue)cale(pos)}
const bascLecture=()=>croisiere?coupe():demarre();
function boucle(n){
 if(!enVue)return;requestAnimationFrame(boucle);
 const dt=clamp((n-dernier)/1000,.001,.05);dernier=n;lenteur=mix(lenteur,dt*1000,.03);if(lenteur>27&&finesse>.5){finesse*=.75;lenteur=16;mesure()}
 t=calme.matches?1.300:t+dt;entree+=dt;const av=pos;
 if(calme.matches){ // sans animation : on passe d'un panneau à l'autre
  if(croisiere){tempo+=dt;if(tempo>DUREE[Math.round(pos)]){tempo=0;cale(Math.round(pos)+1);if(pos>=N-1)coupe()}}
  pos=Math.round(defil());enVoiture=pos>ARCHE;hk=0;vr=0;sens=Math.sign(pos-av)||sens;peins();tableau();return}
 if((anim||croisiere)&&Math.abs(scrollY-yPose)>4)coupe(); // quelqu'un a pris la barre de défilement
 if(anim){const k=clamp((n-anim.t0)/anim.d);pos=mix(anim.de,anim.a,k<.5?4*k*k*k:1-(-2*k+2)**3/2);cale(pos);if(k>=1){pos=anim.a;cale(pos);anim=null;elan=0}}
 else if(croisiere){elan=mix(elan,1/DUREE[Math.round(pos)],.04);pos=Math.min(N-1,pos+elan*dt);cale(pos);if(pos>=N-1){coupe();dis('Arrivé\u00a0! Les applis t’attendent juste en dessous.',4200)}}
 else{const c=defil();pos=Math.abs(c-pos)<.00004?c:pos+(c-pos)*(1-Math.exp(-dt*9))}
 vpos=mix(vpos,(pos-av)/dt,.3);if(Math.abs(pos-av)>1e-5)sens=Math.sign(pos-av);
 // si on lâche entre deux panneaux, le perso roule jusqu'au suivant
 if(!anim&&!croisiere&&!glisse&&!doigt&&enRoute()){const c=defil();repos=Math.abs(c-pos)<.004?repos+dt:0;const e=c-Math.round(c);if(repos>.24&&Math.abs(e)>.2&&c<N-1.001){repos=0;va(sens>0?Math.ceil(c-.2):Math.floor(c+.2),1150)}}
 // vitesse de la route : posée pendant la lecture, vive entre deux panneaux
 const max=enVoiture?2050:980;let but;
 if(croisiere&&!anim){const l=lecture();but=enVoiture?mix(1560,840,l):mix(760,430,l);if(pos>N-1.300)but*=clamp((N-1-pos)*3.600+.12)}
 else but=Math.abs(vpos)<.004?0:Math.sign(vpos)*max*(1-Math.exp(-Math.abs(vpos)*2.300));
 const ar=present('arche');if(ar&&enVoiture!==(sens>0)&&Math.abs(but)<720)but=720*sens;
 const v0=vr;vr+=(but-vr)*(1-Math.exp(-dt*(Math.abs(but)>Math.abs(vr)?3.400:2.400)));if(!but&&Math.abs(vr)<3)vr=0;acc=mix(acc,(vr-v0)/dt,.12);
 const dx=vr*dt;dist+=dx;hk=klax<0?0:clamp(1-(t-klax)/1.500);
 semis(dx);evenements(av,dx);peins();tableau();
}
let enVue=false;
const veille=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!enVue){enVue=true;dernier=performance.now();requestAnimationFrame(boucle)}else if(!v){enVue=false;coupe();tableau()}});
veille.observe(scene);
addEventListener('wheel',coupe,{passive:true});
addEventListener('touchstart',e=>{doigt=true;if(!e.target.closest('.hud,.km,.lance'))coupe()},{passive:true});
for(const k of['touchend','touchcancel'])addEventListener(k,()=>{doigt=false},{passive:true});
lire.onclick=bascLecture;$('#lance').onclick=demarre;
$('#suiv').onclick=()=>{const i=Math.floor((anim?anim.a:pos)+(croisiere&&!anim?.3:.02))+1;if(i>N-1)$('#applis').scrollIntoView({behavior:calme.matches?'auto':'smooth'});else va(i)};
$('#prec').onclick=()=>va(Math.ceil((anim?anim.a:pos)-(croisiere&&!anim?.3:.02))-1);
curseur.addEventListener('pointerdown',()=>{glisse=true;coupe()});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{glisse=false});
curseur.addEventListener('input',()=>{coupe();cale(+curseur.value)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.closest?.('#appli,.objets'))return;const surBouton=e.target.closest?.('button,a');
 if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&enRoute()){e.preventDefault();$(e.key==='ArrowRight'?'#suiv':'#prec').click()}
 else if(e.key===' '&&enRoute()&&!surBouton){e.preventDefault();bascLecture()}
 else if(e.key==='k'||e.key==='K')klaxonne();else if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key))coupe()});
function klaxonne(){klax=t;!enVoiture&&enRoute()?dring():pouet();vibre(enVoiture?[60,40,120]:20)}
$('#klaxon').onclick=klaxonne;
// après un clic à la souris, la barre d'espace reste réservée à lecture / pause
$$('.hud button,.km button,.lance').forEach(b=>b.addEventListener('click',e=>{if(e.detail)b.blur()}));
$$('[data-va]').forEach(b=>b.onclick=()=>{coupe();va(+b.dataset.va)});
$('#repart').onclick=()=>{coupe();pos=N-1;cale(pos);setTimeout(()=>va(0,5200),60)};
document.documentElement.style.setProperty('--auto',`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 26"><path d="M1 19V13c0-2 1-3 2-3.500C5 4 8 2 12 2h12c3 0 5 1 7 3l5 4.500c6 .5 9 2 9 5V19z" fill="#e1251b" stroke="#fff" stroke-width="1.500"/><path d="M7 9.500C8 6 10 4.500 13 4.500h4v5zM19 9.500v-5h5c2 0 3.500.8 5 2l3.500 3z" fill="#27354f"/><circle cx="11" cy="20" r="5" fill="#14161c" stroke="#fff" stroke-width="1.200"/><circle cx="35" cy="20" r="5" fill="#14161c" stroke="#fff" stroke-width="1.200"/></svg>')}")`);
const taille=new ResizeObserver(()=>{mesure();if(!enVue){t=t||1;pos=calme.matches?Math.round(defil()):defil();enVoiture=pos>ARCHE;if(!evts.length&&pos<.1)evts.push({k:'depart',x:uX+150});semis(0);peins()}tableau()});taille.observe(scene);
document.fonts?.ready.then(()=>{mesure();tableau()});
