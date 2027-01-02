// Each entry uses { code, hashes }. See README.md for the format.
const answers = [
  {
    code: 'C7_2_8',
    hashes: [
      '152b6e3ccd325f781993a9bf4bda5281bbc701179df7f0de72757fed0f32adcf',
    ],
  },
  {
    code: 'C8_3_7_4',
    hashes: [
      '74f61299776264f1a8240c9638a7bd843003e77c8a923f15e00ea43c1ea3dce8',
    ],
  },
  {
    code: 'C9_8_2_6',
    hashes: [
      '2b42569fe53ef1e36d60d048864b054f680937d985128fa16a1ec762b8a1af5e',
    ],
  },
  {
    code: 'W7_5_2_5',
    hashes: [
      '4028be389efeb71bb1b685b3f314dc40f87e2d0b97a96f3667479671b4e4129a',
    ],
  },
  {
    code: 'W7_9',
    hashes: [
      'd5e9575b7f699e998288b2ec646ac349a87fb5647d5710a1c98dc911fd9d35b3',
    ],
  },
  {
    code: 'W9_8',
    hashes: [
      'd6478435cc0787f543c4cba5a3abba9bc294ecdb1630b821e6e9e579f1839175',
    ],
  },
  {
    code: 'U7_9',
    hashes: [
      '96676e942bfda631a778c308f1ceea6f7472b71b12b2ff15da61a6a60acfe6ba',
    ],
  },
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
    ],
  },
  {
    code: 'U8_6_6',
    hashes: [
      'bf983a290359a57cb930340403b48b76aac54ee6b78b2f005ac88839459d8c83',
    ],
  },
  {
    code: 'B6_2_3_5',
    hashes: [
      '67b41d0d3c91977eca350b49c7e52ffb6e494c21b2883c3385a9783de5783a8e',
    ],
  },
  {
    code: 'B6_2_7',
    hashes: [
      'f1bca2e5a836f1fe049519ad33c06bf522cba30cde2b5f28306a3359774e7705',
    ],
  },
  {
    code: 'B10_6_5',
    hashes: [
      'cdb898020bfadc81002221b3a797dc952b9376d944ce9033dae48f5498516fc8',
    ],
  },
  {
    code: 'R7_5_2_4',
    hashes: [
      '0e656cb1b8f28a6dca0a1add5cba4e67ba76c5dec44f9c062f094d203e5811f3',
    ],
  },
  {
    code: 'G6_4_7',
    hashes: [
      '533f73224f94eeea0fa7378e683563586b59f87161159653ae7a138b2669b759',
    ],
  },
  {
    code: 'G6_10',
    hashes: [
      'e87ec6d801a2ffd701dbad19157f4d8950e71f39e910c2b9afa00896b9eea823',
    ],
  },
  {
    code: 'G8_6',
    hashes: [
      '0eaa3d4a026d73ac9d42bc0752a77cd2713d41588bf1b1a6ea606fa852ae220d',
    ],
  },
  {
    code: 'G9_2_9',
    hashes: [
      '2d854e01ec0c6bff1dc94b3efe7508a5e14b05671a107ada49eb5eb3e2c2f721',
    ],
  },
  {
    code: 'G9_9',
    hashes: [
      '3fefeb0a42f1da652cfae4a2f820f8d37d83094efd2e9c77da192328e9359719',
    ],
  },
  {
    code: 'G10',
    hashes: [
      '5c01f46e29c77700e842f179f3d4b5fd0c91a31e522b029f8b684f381112de08',
    ],
  },
  {
    code: 'Z5_2_7',
    hashes: [
      'ce2acef941a0b3da799a28fe40b3aa767e1ab55e28ed6a7257cc9074784cc75b',
    ],
  },
  {
    code: 'Z5_5',
    hashes: [
      '09e86ace87ab917c18bc97b22c4c9f0fb358edcdb2b27afbcc41d378ecc5e5b9',
    ],
  },
  {
    code: 'Z5_9',
    hashes: [
      '8e4792155cac85ba942f0e42259337894a6df2f7aec3763717f24dcbddfd03d0',
    ],
  },
  {
    code: 'Z6_2_3_5_4',
    hashes: [
      'eb26bc8468a1223d1efbdc971cb93ba8e3e4f2fd3860b4b8f27b877729a18507',
    ],
  },
  {
    code: 'Z6_3_4_8',
    hashes: [
      '63b5c16c9bd82949df8f06114810cd742a8525d258f52cc1f72a3767f0280d2b',
    ],
  },
  {
    code: 'Z7_6',
    hashes: [
      '733f5e70d1da58182659ddc11eae334ff2080b5704f8b858d3b67fd923d256bc',
    ],
  },
  {
    code: 'Z8_9',
    hashes: [
      'cc2a90552008f57fc53e1aff0db51be64c8d832209bd499ec5a0524bc261a2a4',
    ],
  },
  {
    code: 'Z10',
    hashes: [
      'b9e73fec52be81ee446046431e72944bc5eaeb01dbec321be16d2d6ba22872dc',
    ],
  },
  {
    code: 'A7_5_4',
    hashes: [
      'cd19c7e6bc087320c353d0623afbfdb4b31a19cae7b333b76708278f221628bc',
    ],
  },
  {
    code: 'A9_7',
    hashes: [
      'c9a1ca28f8913087f4259031855134a2300a02c35cdeb91443f6814a946eebcd',
    ],
  },
  {
    code: 'A9_7b',
    hashes: [
      'dd3f606223a4a4219ff1d0c5df676eb0f26213cfd96f49a84307231e78a00a87',
    ],
  },
  {
    code: 'A11_9',
    hashes: [
      '4669cb1624f3188bfc86e732c54eef7ee0327ce59a983c5c1d5d364c85c23adc',
    ],
  },
];
