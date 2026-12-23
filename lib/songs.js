// My top songs of all time, in the order I listed them. id is the track on Spotify, cover its picture there.
const topSongs = [
  { title: "Bertaruh Pada Api", artist: "Dongker", id: "0TblrOwGd4j8YK0cdTRo5v", seconds: 271, cover: "ab67616d00001e026a6202ccd9261f200e5469a5" },
  { title: "The Moon Song", artist: "beabadoobee, Oscar Lang", id: "3s9eWdn8IymCPvVLcKpjww", seconds: 141, cover: "ab67616d00001e02f12c7a6a377a99c42a37db65" },
  { title: "worldstar money (interlude)", artist: "Joji", id: "0baNzeUcPQnQSagpe8T0mD", seconds: 126, cover: "ab67616d00001e028e947f66f6d4eeaa56a28767" },
  { title: "When I Was Your Man", artist: "Bruno Mars", id: "0nJW01T7XtvILxQgC5J7Wh", seconds: 214, cover: "ab67616d00001e02926f43e7cce571e62720fd46" },
  { title: "Natrium Benzoat", artist: "Dongker", id: "12SY7no4flkWWPBjhHAVQQ", seconds: 136, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "berkelana dalam ruang dan mimpi", artist: "The Jansen", id: "1uRvTVCs8SOT3x20MPzgWV", seconds: 157, cover: "ab67616d00001e0244a8fa72c59e1ac2bda2c8ed" },
  { title: "Merusak Kesenangan", artist: "Dongker", id: "0pvgyc1Q2hrEaCDlnwlmVV", seconds: 105, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Kuning", artist: "rumahsakit", id: "6hq8w9e1cj0nxe0YwW3IVJ", seconds: 278, cover: "ab67616d00001e02f246b9ae768f33300c3fa0fe" },
  { title: "superstar", artist: "Ardhito Pramono", id: "7ghRqkDnIWqwbzyLACPKDN", seconds: 138, cover: "ab67616d00001e02ce2225084d3f198ae561dff4" },
  { title: "Mungkin Takut Perubahan", artist: "Lomba Sihir", id: "5431aNwjj7msmgVrCwgEcq", seconds: 189, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "Sparks", artist: "Coldplay", id: "7D0RhFcb3CrfPuTJ0obrod", seconds: 227, cover: "ab67616d00001e029164bafe9aaa168d93f4816a" },
  { title: "Sepenggal Sadar", artist: "Dongker", id: "7zmJB0FuFohHJki2EONggj", seconds: 219, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Pluto Projector", artist: "Rex Orange County", id: "4EWBhKf1fOFnyMtUzACXEc", seconds: 268, cover: "ab67616d00001e02bf6bb9e37fd5aaa8f8559f07" },
  { title: "Tipu Daya Sejarah", artist: "The Jansen", id: "5Tw60wSz1EAGOopnOcFAkx", seconds: 240, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Nirrrlaba", artist: "Lomba Sihir", id: "0iCQz2q6mRneZV8zcnrvZm", seconds: 221, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "Ku Bukan Mesin Lotremu", artist: "The Jansen", id: "1vtHa69RQqnroGsWQuyp05", seconds: 213, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Here We Go Again (Live at Jakarta International Java Jazz Festival 2020) (feat. Ron King Big Band)", artist: "Ardhito Pramono, Ron King Big Band", id: "1Mz3vnFkucQVnzkhSnYIFC", seconds: 259, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "Mereguk Anti Depresan Lagi", artist: "The Jansen", id: "3tfe3JifqPcOYE52NVBcmN", seconds: 232, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Luka di Pelupuk Mata", artist: "Dongker, Binar", id: "4z8VogikJGEwY3MSMAwBJg", seconds: 292, cover: "ab67616d00001e021a61aa892da7ecbfaceddee0" },
  { title: "Superpowers", artist: "Daniel Caesar", id: "736PP5LTtREkDgktNmX3Gu", seconds: 175, cover: "ab67616d00001e027c68face1dc58127f3a7b1cc" },
  { title: "Talking to the Moon", artist: "Bruno Mars", id: "161DnLWsx1i3u1JT05lzqU", seconds: 218, cover: "ab67616d00001e027039c1c841fc3dfa2ad8a0d8" },
  { title: "Kisah Sebentar", artist: "Tulus", id: "3fGWPIZBym8LMkIQUgFzyL", seconds: 174, cover: "ab67616d00001e027847ec0808b24c9f57386d88" },
  { title: "Say Hello (Live at Jakarta International Java Jazz Festival 2020)", artist: "Ardhito Pramono", id: "7nrIqsS9wMFPUnIZkHu1wU", seconds: 305, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "Yellow", artist: "Coldplay", id: "3AJwUDP919kvQ9QcozQPxg", seconds: 267, cover: "ab67616d00001e029164bafe9aaa168d93f4816a" },
  { title: "Coffee", artist: "beabadoobee", id: "429NtPmr12aypzFH3FkN9l", seconds: 127, cover: "ab67616d00001e02ad2c1e1bcbc8d7415636691b" },
  { title: "fine today (Nanti Kita Cerita Tentang Hari Ini - Original Motion Picture Soundtrack)", artist: "Ardhito Pramono", id: "6EviFqpmuvHfQaExMKmt0A", seconds: 194, cover: "ab67616d00001e028816250e32883fe73ce15bc9" },
  { title: "What Do You Feel About Me", artist: "Ardhito Pramono", id: "4SrpTN0907m7OT60sYI9GS", seconds: 210, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "Plaza Avenue (Live at Jakarta International Java Jazz Festival 2020) (feat. Ron King Big Band)", artist: "Ardhito Pramono, Ron King Big Band", id: "4O7hemfj937kkMouKLvIF4", seconds: 289, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "Satu Hari Di Bulan Juni", artist: "Tulus", id: "4GlqpiyXGgRKuhGJUdoHot", seconds: 196, cover: "ab67616d00001e027c52c7f7d1da8625e4376795" },
  { title: "Tuhan di Reruntuh Kota", artist: "Dongker, Tomy Herseta, Whiteskkeleton", id: "707PaImucqTzUyMD50yce5", seconds: 196, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Lover Is a Day", artist: "Cuco", id: "1ucnuV88gFTfR3BalmznDk", seconds: 456, cover: "ab67616d00001e02cf20feb84982ec2d6b3c4646" },
  { title: "Bunga Tidur", artist: "Tulus", id: "2o9AHYt8uSxS7tPnukrDaI", seconds: 212, cover: "ab67616d00001e027c52c7f7d1da8625e4376795" },
  { title: "Dua Bilah Mata Pedang", artist: "The Jansen", id: "43l4FU53DGRBFfnRDlVu2d", seconds: 244, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Here We Go Again / Fanboi", artist: "Ardhito Pramono", id: "1sUcuZMuz5Kn5rATfzL77v", seconds: 192, cover: "ab67616d00001e0276a6c9636cdea03452d3e980" },
  { title: "Semua Orang Pernah Sakit Hati", artist: "Lomba Sihir", id: "0lAwrV80YlQCGeqPtMIQjB", seconds: 201, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "Hati dan Paru-Paru", artist: "Lomba Sihir", id: "2Vr4pkF5iz9bry11bjkpVK", seconds: 244, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "The Sun", artist: "Ardhito Pramono", id: "1t0ZWTC7tBk8mQzBzSu1HH", seconds: 222, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "Rayakan Pemenang", artist: "Morfem", id: "52v1IcYW8l17Q72wWMeklf", seconds: 248, cover: "ab67616d00001e02b6a736c753e4de1be8cb4649" },
  { title: "It Will Rain", artist: "Bruno Mars", id: "0M3HkE321xpCbCYqVKzr1q", seconds: 258, cover: "ab67616d00001e02dec2e6bae5062b94fc4eeb84" },
  { title: "Balada Gehel", artist: "Dongker", id: "2I1p3z0rQEIrLP1LsRGybQ", seconds: 63, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Ribuan Memori", artist: "Lomba Sihir", id: "4eAhp402meOIEhybaebmyJ", seconds: 256, cover: "ab67616d00001e026062de27beabb8e0bc8e9cf2" },
  { title: "Love Me", artist: "Lil Tecca", id: "4e0FYxSROat25pH16zMTZI", seconds: 117, cover: "ab67616d00001e02bd69bbde4aeee723d6d08058" },
  { title: "cigarettes of ours", artist: "Ardhito Pramono", id: "77SiKnkNEnRw0uoPE4wuEp", seconds: 222, cover: "ab67616d00001e02ce2225084d3f198ae561dff4" },
  { title: "Bubble Gum", artist: "Clairo", id: "3zksbXteOCeSusJ5Xltr3t", seconds: 176, cover: "ab67616d00001e025d93417bde90e0bd951dab08" },
  { title: "Langit Tak Seharusnya Biru", artist: "The Jansen", id: "1zWkI1wgl2H3jfLwXIGyMK", seconds: 229, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Di Neraka", artist: "Dongker", id: "73H3D5n95L5JUCXXOTzQ5l", seconds: 221, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "I Placed My Heart", artist: "Ardhito Pramono", id: "0QHcKxKqQ5032thSSpIN1k", seconds: 187, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "Kau Pemeran Utama Di Sebuah Opera", artist: "The Jansen", id: "6P3sYc1pBoSFmV5amOXykw", seconds: 193, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Cloud 9", artist: "Beach Bunny", id: "6vFsBXYczYsP0H3lgunZOm", seconds: 147, cover: "ab67616d00001e02d6fd719531afda5f9cc0e248" },
  { title: "The Race - Remix", artist: "Tay-K, 21 Savage, Young Nudy", id: "7d19457woBxmPRCq255YqM", seconds: 212, cover: "ab67616d00001e02fbfeb7ded12a79fbd98f99e8" },
  { title: "Timur", artist: "The Adams", id: "2bEuh25NMtUEQGu6VqohPu", seconds: 299, cover: "ab67616d00001e02848d417028ad1eb2f8ff9c26" },
  { title: "We Never Change", artist: "Coldplay", id: "5TB6QgrF0RPIxSCGfRDLoe", seconds: 249, cover: "ab67616d00001e029164bafe9aaa168d93f4816a" },
  { title: "二十歳の恋", artist: "Lamp", id: "1EA40FX9aBaKIXwIp83WzL", seconds: 193, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "Panasea", artist: "rumahsakit", id: "2v0vKdardqBzAPhObJyAvd", seconds: 271, cover: "ab67616d00001e02bb45efb800ffbef7dfb62104" },
  { title: "Thrills", artist: "Grrrl Gang", id: "1ZJaJPoS4gDiEJetz3glPt", seconds: 120, cover: "ab67616d00001e024e4b1627233ab64ce848571a" },
  { title: "Congratulations (feat. Bilal)", artist: "Mac Miller, Bilal", id: "1OubIZ0ARYCUq5kceYUQiO", seconds: 256, cover: "ab67616d00001e022e92f776279eaf45d14a33fd" },
  { title: "Tak Ada Waktu Tepat Untuk Berita Buruk", artist: "Lomba Sihir", id: "58yYXKH0TKKSRDvPdWKPxm", seconds: 235, cover: "ab67616d00001e0230a6f838a45593c6651e5d7f" },
  { title: "Walking Back Home", artist: "FUR", id: "7lu5yyLdgRTMTnYw8yCWvM", seconds: 137, cover: "ab67616d00001e0250bc282ab40d2383ee489bfc" },
  { title: "Águas De Março", artist: "Elis Regina, Antônio Carlos Jobim", id: "15ouqiBsgL12olEwP3COsH", seconds: 214, cover: "ab67616d00001e02292018d60c3e04f17656657a" },
  { title: "Mercusuar", artist: "Kunto Aji", id: "3fgdtD7nivCvPueM8UmvFg", seconds: 236, cover: "ab67616d00001e02eca8a5aae4cb16e5d99937c9" },
  { title: "Labirin", artist: "Tulus", id: "0pDmW5AOpl1Wi58Ob0xXB8", seconds: 183, cover: "ab67616d00001e02b45389e5c90048351ad42039" },
  { title: "Sudah - Story of Kale - Original Motion Picture Soundtrack", artist: "Ardhito Pramono", id: "5QGdWvXwXMK2Zx6eKagyue", seconds: 206, cover: "ab67616d00001e021694d3d44da75cea069c4b79" },
  { title: "Teman Hidup", artist: "Tulus", id: "1U1qumuS2O5Qttw8G7UXOZ", seconds: 223, cover: "ab67616d00001e027847ec0808b24c9f57386d88" },
  { title: "Angin Pujaan Hujan", artist: "Payung Teduh", id: "43LZAANFvlIKMgcU4QiYBx", seconds: 218, cover: "ab67616d00001e028ee03809d40edb632fadd3c0" },
  { title: "Happiness", artist: "Rex Orange County", id: "2rXVtoLBHuXcNB5DVfIc9p", seconds: 280, cover: "ab67616d00001e0294c6cd33b8be451c2372c6fa" },
  { title: "The Girl From Ipanema - 2008 Remastered", artist: "Frank Sinatra, Antônio Carlos Jobim", id: "3NdHYXQK5gkFFEZvSMVVj6", seconds: 194, cover: "ab67616d00001e02b81d66d1416afa139d12767b" },
  { title: "Lit (feat. Hardstop Lucas)", artist: "LookatBook, Hardstop Lucas", id: "7e8SO7RvvGBLRuzlnUml5N", seconds: 185, cover: "ab67616d00001e0267ec1eda1fa675f46cd7f25e" },
  { title: "Clocks", artist: "Coldplay", id: "0BCPKOYdS2jbQ8iyB56Zns", seconds: 308, cover: "ab67616d00001e02de09e02aa7febf30b7c02d82" },
  { title: "Last Train At 25 O'clock", artist: "Lamp", id: "3VPBPBZKxQu3bqeuzz8gRm", seconds: 264, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "Sewindu", artist: "Tulus", id: "0nXXgjpcisM0bheuDZHAub", seconds: 240, cover: "ab67616d00001e027847ec0808b24c9f57386d88" },
  { title: "SLOW DANCING IN THE DARK", artist: "Joji", id: "0rKtyWc8bvkriBthvHKY8d", seconds: 209, cover: "ab67616d00001e0260ba1d6104d0475c7555a6b2" },
  { title: "From The Window", artist: "Lamp", id: "7JNRbAGTrJVjx88GvHBaUP", seconds: 218, cover: "ab67616d00001e0293f8255e8ef96dab71690965" },
  { title: "EARFQUAKE", artist: "Tyler, The Creator", id: "5hVghJ4KaYES3BFUATCYn0", seconds: 190, cover: "ab67616d00001e0230a635de2bb0caa4e26f6abb" },
  { title: "I Wish You Love", artist: "Laufey", id: "5zHLswJplBXyPstFSSMIOH", seconds: 155, cover: "ab67616d00001e02afe473a4a47a4e69ab174069" },
  { title: "ゆめうつつ", artist: "Lamp", id: "1GTC0DN9LGOdP0NdvoHyX7", seconds: 316, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "That's Life - 2008 Remastered", artist: "Frank Sinatra", id: "4dt6XKr0xKdPzjFhwB8dBm", seconds: 187, cover: "ab67616d00001e02b81d66d1416afa139d12767b" },
  { title: "Kau Si Lagu Sedih", artist: "Dongker, Made Dharma, Raka Soetrisno", id: "2DTkZYBzotNxFM3WzVhJ1k", seconds: 253, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "For Lovers", artist: "Lamp", id: "6BGNjTZ8zp9MlsIydBa7A9", seconds: 75, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "Get You (feat. Kali Uchis)", artist: "Daniel Caesar, Kali Uchis", id: "7zFXmv6vqI4qOt4yGf3jYZ", seconds: 278, cover: "ab67616d00001e023138f891f3075c9c5d944037" },
  { title: "Sesaat Kau Hadir", artist: "Utha Likumahuwa", id: "1dMmkgiggnLUnlvRKZoBWG", seconds: 237, cover: "ab67616d00001e0207e154a728f704a150c10e7e" },
  { title: "Oblivion", artist: "Rufi-O, Lily Potter", id: "2zhPy8zbBf53XgTtkEbnbO", seconds: 153, cover: "ab67616d00001e024bbaf105b986e1b04330c393" },
  { title: "Sedih Memandang Mimpi", artist: "Dongker", id: "4e15EYSGmknMOnXQrrRQ4Q", seconds: 315, cover: "ab67616d00001e023e7361f538b63cf3ebd8811a" },
  { title: "New Patek", artist: "Lil Uzi Vert", id: "0Fpen1PTuEnCmOJtUU9Iud", seconds: 343, cover: "ab67616d00001e02099a7b2bba7b013c1292eacf" },
  { title: "Godspeed", artist: "Frank Ocean", id: "34xTFwjPQ1dC6uJmleno7x", seconds: 178, cover: "ab67616d00001e02c5649add07ed3720be9d5526" },
  { title: "Terlalu Bodoh Untuk Bandung", artist: "Dongker", id: "5g6PU8X2fHhfvo0LPsfAhD", seconds: 89, cover: "ab67616d00001e02a391b512aafcfd6d7611cefa" },
  { title: "Kidung - Remastered", artist: "Bram, Dianne, Chris Manusama", id: "0Uyh7UINyHXHjZGFZst8Bc", seconds: 253, cover: "ab67616d00001e02ad3605bbc05bcbc1ae7fff82" },
  { title: "Everything Happens To Me", artist: "Chet Baker", id: "00jqmEUSISjkugkuFxGiTo", seconds: 305, cover: "ab67616d00001e021cb6a101d306a562d210f334" },
  { title: "Hijrah Ke London", artist: "The Changcuters", id: "3821tdFqPQeJNYxryIqIev", seconds: 206, cover: "ab67616d00001e02503637ccb15e00eb225a564c" },
  { title: "Monokrom", artist: "Tulus", id: "4GfK1qOF3uBWidbPlTCQRL", seconds: 215, cover: "ab67616d00001e0271c65edbeed32af70b900637" },
  { title: "Selamanya", artist: "Lomba Sihir", id: "5WBiGcjbYZvx3yMGpFGOPg", seconds: 237, cover: "ab67616d00001e025ae6907c61f36a30628ba789" },
  { title: "Esok Kan Masih Ada", artist: "Utha Likumahuwa", id: "4OnjSIwHvgpvUIP37y18zF", seconds: 252, cover: "ab67616d00001e0207e154a728f704a150c10e7e" },
  { title: "Celaka Kau, Sampah!", artist: "Dongker", id: "7zXKu9kIMUNetEk7YI2rSg", seconds: 52, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Semua Bisa Bilang", artist: "Margie Segers", id: "6Damx7VWBRB21R63QachpQ", seconds: 258, cover: "ab67616d00001e02f5f8d7b037022d4e7695dc50" },
  { title: "Suicidal", artist: "YNW Melly", id: "1iSqfoUFnQwV0QW1EfUit8", seconds: 223, cover: "ab67616d00001e02c945e5741f61e867c75aa97e" },
  { title: "Let Me Go", artist: "Daniel Caesar", id: "3ym8ajVmKm6Fybgov3WBI5", seconds: 217, cover: "ab67616d00001e027c68face1dc58127f3a7b1cc" },
  { title: "These Foolish Things - Remastered 1995", artist: "Lester Young", id: "7AHF3V7qRPhZV7gzJLZ3CL", seconds: 188, cover: "ab67616d00001e02a7e84c8cbce9eb49aa8b40fb" },
  { title: "Tuan, Kau Pikir Kami Apa?", artist: "Dongker", id: "1IOuCTINLk3eFcqdN7DWN2", seconds: 173, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "All I Want", artist: "Kodaline", id: "0NlGoUyOJSuSHmngoibVAs", seconds: 306, cover: "ab67616d00001e023e42854096da9a3b1ca901c9" },
  { title: "Falling Behind", artist: "Laufey", id: "4KGGeE7RJsgLNZmnxGFlOj", seconds: 174, cover: "ab67616d00001e0248341e864d4b4881f56f01b4" },
  { title: "Misty - Live At Deutschlandhalle, Berlin, 1960", artist: "Ella Fitzgerald, The Paul Smith Quartet", id: "13V42foSPRVccg7Ksh9Pnx", seconds: 164, cover: "ab67616d00001e023e651db33f36c595313b7d6f" },
  { title: "Behind The Moon Shadow", artist: "Lamp", id: "77zsHdb523rUQnOYUSG3qb", seconds: 310, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "Langit Abu-Abu", artist: "Tulus", id: "2FaquTc3FYvNm7RuO1gD6O", seconds: 203, cover: "ab67616d00001e0271c65edbeed32af70b900637" },
  { title: "bitterlove", artist: "Ardhito Pramono", id: "74OLXYsvpfmSgPCMMi898K", seconds: 216, cover: "ab67616d00001e02a2768e73a7779fa004ea3816" },
  { title: "Love Song", artist: "Grrrl Gang", id: "24GzZhuO5eYkG2lypqtoe9", seconds: 125, cover: "ab67616d00001e02aac5c424e3fae589e5004665" },
  { title: "Somebody To You", artist: "The Vamps", id: "6VrLYoQKdhu1Jruei06t65", seconds: 185, cover: "ab67616d00001e029f89b8390933e9ccb3673c89" },
  { title: "Riptide", artist: "Vance Joy", id: "7yq4Qj7cqayVTp3FF9CWbm", seconds: 204, cover: "ab67616d00001e02d3ce97395ff522b0d70c1094" },
  { title: "Waking Up Together With You", artist: "Ardhito Pramono", id: "6WsG550j67Aj29z0iel7lo", seconds: 179, cover: "ab67616d00001e02faf1ccba47de7ff955f54a44" },
  { title: "Kukira Kau Rumah", artist: "Amigdala", id: "1xdp8tXLTGbPeUSEODP9N7", seconds: 207, cover: "ab67616d00001e021f0212804c2a4c11810ac568" },
  { title: "Bicaralah Padaku", artist: "Dongker", id: "6QDEceSDMLVJYW9ZcAeSep", seconds: 92, cover: "ab67616d00001e02a391b512aafcfd6d7611cefa" },
  { title: "High Fashion (feat. Mustard)", artist: "Roddy Ricch, Mustard", id: "07KXEDMj78x68D884wgVEm", seconds: 220, cover: "ab67616d00001e02820b43679aab8d3b47001f9c" },
  { title: "Konservatif", artist: "The Adams", id: "7qUkZhXym0LCTdcmwhGO3b", seconds: 292, cover: "ab67616d00001e02535749cdd3ac5452d99289be" },
  { title: "Mati Muda", artist: "Kelompok Penerbang Roket", id: "4oMfKuRrijFdknq3Fkz07W", seconds: 134, cover: "ab67616d00001e028ef413ae0a5c87828e6c9832" },
  { title: "Moon River", artist: "Frank Sinatra", id: "2KNMqqNd3sLfeN4ukKduRT", seconds: 199, cover: "ab67616d00001e02ff0dae802acb38075786b58c" },
  { title: "SICKO MODE", artist: "Travis Scott", id: "2xLMifQCjDGFmkHkpNLD9h", seconds: 313, cover: "ab67616d00001e02daec894c14c0ca42d76eeb32" },
  { title: "Mati Saja", artist: "Dongker, Tarrarin, Whiteskkeleton", id: "5ZbT4Yyo5J6B0V4cL7JS1E", seconds: 338, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Loose", artist: "Daniel Caesar", id: "59acp1OhcvxwVBwQJBYKuX", seconds: 186, cover: "ab67616d00001e023138f891f3075c9c5d944037" },
  { title: "Mari Bercerita", artist: "Payung Teduh, Ichamalia", id: "68rEYM1ZXIv0ozbxTTh8N1", seconds: 302, cover: "ab67616d00001e0253037b98177c143a06466ec5" },
  { title: "Let It Snow! Let It Snow! Let It Snow! (with The B. Swanson Quartet)", artist: "Frank Sinatra, B. Swanson Quartet", id: "4kKdvXD0ez7jp1296JmAts", seconds: 155, cover: "ab67616d00001e029457e3a848ca8bc8270f6057" },
  { title: "Television / So Far So Good", artist: "Rex Orange County", id: "5OUTFH5acycdnf8OVo21Gv", seconds: 263, cover: "ab67616d00001e0294c6cd33b8be451c2372c6fa" },
  { title: "Roda Gila", artist: "Kelompok Penerbang Roket", id: "3V0yduUwPTwpNTDskCSPh2", seconds: 211, cover: "ab67616d00001e021e1788ab4d6f76c054377297" },
  { title: "Una Lady Como Tú", artist: "Manuel Turizo", id: "7MHN1aCFtLXjownGhvEQlF", seconds: 213, cover: "ab67616d00001e02d0311c65e8a2e0858d79ccc4" },
];

// Picks that are not in the list above
const others = [
  { title: "It Could Happen To You", artist: "Laufey", id: "1pyfaPU3aw8JorXRJQf6cs", seconds: 128, cover: "ab67616d00001e0213832cc69a78c53b18a8bc10" },
  { title: "Forever Last", artist: "Natasya Elvira, Ardhito Pramono", id: "4VqjN6MoZ5MPuVkeQKHs3Y", seconds: 223, cover: "ab67616d00001e02e232b796113e867115a22019" },
  { title: "Menghujam Jantungku", artist: "Tompi", id: "6VmfI8TnfhrFHqImmvubvZ", seconds: 213, cover: "ab67616d00001e024c13f079d1f0410899feeba0" },
  { title: "Cheek To Cheek", artist: "Ella Fitzgerald, Louis Armstrong", id: "33jt3kYWjQzqn3xyYQ5ZEh", seconds: 355, cover: "ab67616d00001e02a0b669c5273f36ffefcf1ebc" },
  { title: "Souvenir d'Italie", artist: "Lelio Luttazzi", id: "6CeajvxcjyZ46cGbrKwq9n", seconds: 72, cover: "ab67616d00001e02760810a1a1c36a610a54db0f" },
  { title: "deep in it", artist: "berlioz, Ted Jasper", id: "3J2WUEn6oFN8eDPZov7w9I", seconds: 155, cover: "ab67616d00001e02c743cb5d8de54b825b0b3729" },
  { title: "Bye Bye Blackbird - Cover", artist: "Natasya Elvira", id: "2irIRSTaDxuSPRrXO6jYTG", seconds: 155, cover: "ab67616d00001e02bab36830137981a043dfa606" },
  { title: "Souvenir d'Italie", artist: "Lelio Luttazzi", id: "1tZktX14wgPad0hC6Csbbx", seconds: 125, cover: "ab67616d00001e02f56232cb458212b062fd088a" },
  { title: "Valentine", artist: "Laufey", id: "6cx5CvFhqN19efStehJqoW", seconds: 169, cover: "ab67616d00001e0248341e864d4b4881f56f01b4" },
  { title: "Saudade Vem Correndo", artist: "Stan Getz, Luiz Bonfá, Maria Toledo", id: "3QxAadrRx8aSEVd6Qzr8KF", seconds: 219, cover: "ab67616d00001e02efece5a77521bdc11757a423" },
  { title: "Garota de Ipanema", artist: "Antônio Carlos Jobim", id: "2vTDA7mOYWtuduCylWfiFd", seconds: 243, cover: "ab67616d00001e02dbf19f504476a6d8fcacb604" },
  { title: "Corcovado (Quiet Nights Of Quiet Stars)", artist: "Stan Getz, João Gilberto, Astrud Gilberto, Antônio Carlos Jobim", id: "0Wh99eifNTNqDFRtzWhCE2", seconds: 257, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "Só Danço Samba", artist: "Stan Getz, Luiz Bonfá", id: "5je0CDv1Z1hT82Nek1Fjhl", seconds: 218, cover: "ab67616d00001e02efece5a77521bdc11757a423" },
  { title: "Água de Beber", artist: "Astrud Gilberto, Antônio Carlos Jobim", id: "3QKJELWORZZ7rUZDWeMWSA", seconds: 138, cover: "ab67616d00001e02b48a079c5273b6141af2dc35" },
  { title: "Só Tinha De Ser Com Você", artist: "Elis Regina, Antônio Carlos Jobim", id: "209ucYTS6vWEV5iydrHiOt", seconds: 233, cover: "ab67616d00001e02292018d60c3e04f17656657a" },
  { title: "Wave", artist: "Antônio Carlos Jobim", id: "2hXBS8q9rGMovfG1S8FB4F", seconds: 177, cover: "ab67616d00001e02c634d4769c1fb60221cdc021" },
  { title: "Drinking Water (Aqua de Beber)", artist: "Antônio Carlos Jobim, Frank Sinatra", id: "0d7rAcuh3djewMUKGxyVG8", seconds: 155, cover: "ab67616d00001e027d6f106efadd36f7779383c7" },
  { title: "Tin Tin Por Tin Tin", artist: "João Gilberto", id: "54nMyXP7zFHWc2nrThkZ6v", seconds: 220, cover: "ab67616d00001e020ca6c4876c97a9d4fea4c482" },
  { title: "Desafinado", artist: "Stan Getz, João Gilberto", id: "2tcfbkABIwzpepPyaFsYF4", seconds: 248, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "Besame Mucho", artist: "João Gilberto", id: "2yEpIibskkd64N9l5NsuJC", seconds: 526, cover: "ab67616d00001e020ca6c4876c97a9d4fea4c482" },
  { title: "Wave", artist: "João Gilberto", id: "3JbZ8W2aFTIEP6EidBlN38", seconds: 282, cover: "ab67616d00001e020ca6c4876c97a9d4fea4c482" },
  { title: "Insensatez", artist: "Stan Getz, Luiz Bonfá, Maria Toledo", id: "0TIcunekQoeUnXMEgvb6sk", seconds: 201, cover: "ab67616d00001e02977f615be04be8c21a4be906" },
  { title: "Triste", artist: "Elis Regina, Antônio Carlos Jobim", id: "0PHGV9pWYv91WCeCXhdWye", seconds: 162, cover: "ab67616d00001e02292018d60c3e04f17656657a" },
  { title: "Triste", artist: "Antônio Carlos Jobim, Frank Sinatra", id: "66g84pXojzw5JNoWJ4SGFr", seconds: 161, cover: "ab67616d00001e027d6f106efadd36f7779383c7" },
  { title: "Wave", artist: "Antônio Carlos Jobim, Frank Sinatra", id: "4qY2AhtXXuWST74MrShHTu", seconds: 202, cover: "ab67616d00001e027d6f106efadd36f7779383c7" },
  { title: "Só Danço Samba - Stereo Version", artist: "Stan Getz, João Gilberto, Antônio Carlos Jobim", id: "4NxBcL5Po9ZNrtfbZ08SId", seconds: 220, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "O Pato - Ultimate Mix", artist: "João Gilberto", id: "5nHimcXKoQiJtKytX9Gx21", seconds: 122, cover: "ab67616d00001e02937268cc4480e4ae7dcc6570" },
  { title: "スウェイ・イット・フラ・ガール", artist: "Lisa Ono", id: "5CzhAD9QczjC4IYwmlfDPH", seconds: 266, cover: "ab67616d00001e02541aefb6f6f1a51caece4be4" },
  { title: "Vivo Sohando - Stereo Version", artist: "Stan Getz, João Gilberto, Antônio Carlos Jobim", id: "6bGoOBQ8bAorlQ5LoEOdiG", seconds: 177, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "Doralice - Stereo Version", artist: "Stan Getz, João Gilberto, Antônio Carlos Jobim", id: "2s9UFO4G23DGzo8kYBkZcT", seconds: 166, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "Triste", artist: "Antônio Carlos Jobim", id: "1N9e1myOWV26evyObwnkoM", seconds: 130, cover: "ab67616d00001e02c634d4769c1fb60221cdc021" },
  { title: "Aquarela do Brasil (Participação especial de Gilberto Gil e Caetano Veloso)", artist: "João Gilberto, Caetano Veloso, Gilberto Gil", id: "6K9LWxm740uE2m94xspjm6", seconds: 392, cover: "ab67616d00001e02873697581aed6a4f0bbd9097" },
  { title: "O Grande Amor", artist: "Stan Getz, João Gilberto, Antônio Carlos Jobim", id: "5GjCLHeNC77C0IbTkOU3tI", seconds: 327, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "Look To The Sky", artist: "Antônio Carlos Jobim", id: "0t7RB5ABfPzDB5vCh1oVX7", seconds: 140, cover: "ab67616d00001e02c634d4769c1fb60221cdc021" },
  { title: "Para Machuchar Meu Coracao", artist: "Stan Getz, João Gilberto, Antônio Carlos Jobim", id: "5UaJ4zxtCIi5WZomhoZIeq", seconds: 307, cover: "ab67616d00001e02417cc363d7286a88489dee3c" },
  { title: "雨降る夜の向こう", artist: "Lamp", id: "24kobKjeJdJPXnqaf5hB93", seconds: 312, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "A Toshi no Aki", artist: "Lamp", id: "2QmfEczZyFTRhXJ9F81EP2", seconds: 248, cover: "ab67616d00001e023f7f5ac547d2b4991df123b8" },
  { title: "密やかに", artist: "Lamp", id: "1vH0VkHWjdFkh0R2hhBh6n", seconds: 174, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "The Last Dance", artist: "Lamp", id: "5uoDcbqF4mNYjyhDqFRnOk", seconds: 215, cover: "ab67616d00001e025d14ae6758a4b9c0342128bb" },
  { title: "Kimiga Nakunara", artist: "Lamp", id: "5nhvIcNFeFkNGwhDiOrfrM", seconds: 297, cover: "ab67616d00001e021dfb1b0660891d558b81e7e5" },
  { title: "Raindrop City", artist: "Lamp", id: "0JTjuVPS4frbrnCfiEs4Ud", seconds: 262, cover: "ab67616d00001e0293f8255e8ef96dab71690965" },
  { title: "Nothing", artist: "Bruno Major", id: "1lORkxEMmsCZqhoxcmk3A3", seconds: 163, cover: "ab67616d00001e02e321a69d7454d9365c667187" },
  { title: "not a lot, just forever", artist: "Adrianne Lenker", id: "11hEwcy9LMEvzAlOYAFhkK", seconds: 250, cover: "ab67616d00001e028ebe185fc4824bc6e568b511" },
  { title: "Oncle Jazz", artist: "Men I Trust", id: "204t5SErksNRHRhU52g5JF", seconds: 58, cover: "ab67616d00001e02080a103172ab636cd50df7f0" },
  { title: "If I See You Tomorrow", artist: "Vira Talisa", id: "2B5mptUTfxrq1JTEUd4kTH", seconds: 158, cover: "ab67616d00001e02a66aa496036bab25b09c6d6c" },
  { title: "Mr. Loverman", artist: "Ricky Montgomery", id: "2IVsRhKrx8hlQBOWy4qebo", seconds: 217, cover: "ab67616d00001e025d0b970342518ac22be8e844" },
  { title: "FRIENDS", artist: "LAUNDRY DAY", id: "3usbnvDFtOhY09cRNar8Zg", seconds: 266, cover: "ab67616d00001e02400e3d7b35c50f3d26012d22" },
  { title: "Remember You - Original Version", artist: "Dominurmom", id: "0EEdLlXY1kUB9E12nqhi8J", seconds: 158, cover: "ab67616d00001e02f1b2ce75857545ecf178f245" },
  { title: "Numb", artist: "Men I Trust", id: "6Ijmj8Z0L31hCp5pLZnT5U", seconds: 219, cover: "ab67616d00001e029a540602e3738c1d053b3857" },
  { title: "You're Gonna Live Forever in Me", artist: "John Mayer", id: "51lPx6ZCSalL2kvSrDUyJc", seconds: 190, cover: "ab67616d00001e020e0d1437c1aa269878d5480d" },
  { title: "Show Me How", artist: "Men I Trust", id: "75IQVo8hqI1iwVZyvkN2VT", seconds: 215, cover: "ab67616d00001e02deeb617204bc14f4ee87b057" },
  { title: "anything", artist: "Adrianne Lenker", id: "4PwWESSlTwzvw9B7bmtTLS", seconds: 202, cover: "ab67616d00001e028ebe185fc4824bc6e568b511" },
  { title: "Ada titik-titik di ujung doa", artist: "Sal Priadi", id: "1E7zLPDdqo0OvzVmGj5aoV", seconds: 305, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Foto kita blur", artist: "Sal Priadi", id: "5POrnkQAprvkordH0kB25O", seconds: 271, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Mencintaimu", artist: "Sal Priadi", id: "26aNjbOgTVrFZEx7was69A", seconds: 274, cover: "ab67616d00001e02489cd3228dbaa5552e5ed8c9" },
  { title: "Yasudah", artist: "Sal Priadi", id: "3qhj6auEMIDhJv6oCHI9fJ", seconds: 296, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Episode", artist: "Sal Priadi", id: "2a6wNAPFnEHT1sHDZh5p3B", seconds: 314, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Di mana alamatmu sekarang", artist: "Sal Priadi", id: "0ttFueUDx5ZcxlV0jHiDxB", seconds: 308, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Biar jadi urusanku", artist: "Sal Priadi", id: "3f3jS09mFLkbtLc1rWPZqL", seconds: 278, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Zuzuzaza", artist: "Sal Priadi", id: "3KUks16xYXUuhpp0rhEsSl", seconds: 212, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Hi, selamat pagiii", artist: "Sal Priadi", id: "5WrVgPYXJlIHSf177rDpNL", seconds: 258, cover: "ab67616d00001e02686acaaa87bfc6ebb42b3bd2" },
  { title: "Misteri Minggu Pagi", artist: "Sal Priadi", id: "7tXOEbwuKiNUXC9AGXG1NY", seconds: 316, cover: "ab67616d00001e02d9f71d61eb0bf31a1c2c303e" },
  { title: "Irama Laot Teduh", artist: "Sal Priadi", id: "1lOknqLTXzWQnYRZqOIUcX", seconds: 284, cover: "ab67616d00001e02c0665d7901fda80141c3aa7b" },
  { title: "Dalam Diam", artist: "Sal Priadi", id: "56c3vqQGXqSSMB5ljTT23U", seconds: 393, cover: "ab67616d00001e0283b0105f3ea493fcf0da7443" },
  { title: "Bulan Yang Baik", artist: "Sal Priadi", id: "5IgZ9Y4B9Dsi3VtIJSB75e", seconds: 266, cover: "ab67616d00001e02a868a95571921dda5bbe709b" },
  { title: "Apa Kabar?", artist: "Kunto Aji", id: "34IPiW2cwzwBfH0c5dC6CV", seconds: 218, cover: "ab67616d00001e0259eb5f9b462d4508622b3ccf" },
  { title: "Asimetris", artist: "Kunto Aji", id: "3MbmC4kenrfMxcgqYjdcI3", seconds: 315, cover: "ab67616d00001e02c7602157f4418813b36c2cf5" },
  { title: "Jernih", artist: "Kunto Aji", id: "5YRKBYBlphckCllFczLzAR", seconds: 278, cover: "ab67616d00001e02c7602157f4418813b36c2cf5" },
  { title: "Rona Merah Langit", artist: "Kunto Aji", id: "2qLERqFBztNjBKuZNMaqQK", seconds: 336, cover: "ab67616d00001e02c7602157f4418813b36c2cf5" },
  { title: "Jangan Melamun Saat Hujan", artist: "Kunto Aji", id: "63aCGuThu6h8V8ms95zmCG", seconds: 273, cover: "ab67616d00001e02c7602157f4418813b36c2cf5" },
  { title: "Pilu Membiru", artist: "Kunto Aji", id: "6A5tlFsbty5iJkSqMFWNFs", seconds: 252, cover: "ab67616d00001e02b7d74c7fa660999ad4ff0e8d" },
  { title: "Rehat", artist: "Kunto Aji", id: "7mjO4RbTZIb1SfE8G673Lm", seconds: 354, cover: "ab67616d00001e02b7d74c7fa660999ad4ff0e8d" },
  { title: "Konon Katanya", artist: "Kunto Aji", id: "30EfgGFU4xZjhGBPsPUT8d", seconds: 188, cover: "ab67616d00001e02b7d74c7fa660999ad4ff0e8d" },
  { title: "Saudade", artist: "Kunto Aji", id: "2XqpHPNlK9KbeIVqfSeLMO", seconds: 230, cover: "ab67616d00001e02b7d74c7fa660999ad4ff0e8d" },
  { title: "Ekspektasi", artist: "Kunto Aji", id: "6hp0V1cmFTTSvPcqFPUH1j", seconds: 268, cover: "ab67616d00001e02eca8a5aae4cb16e5d99937c9" },
  { title: "Amatiran", artist: "Kunto Aji", id: "5xiN2mFAv4NXxMu9JgBOEE", seconds: 265, cover: "ab67616d00001e02eca8a5aae4cb16e5d99937c9" },
  { title: "Terlalu Lama Sendiri", artist: "Kunto Aji", id: "2BYjHJxyEgy5Bu8wFgeSAg", seconds: 242, cover: "ab67616d00001e02eca8a5aae4cb16e5d99937c9" },
  { title: "Melting", artist: "Kali Uchis", id: "2kSb3wYSOV996xA2NSmpck", seconds: 209, cover: "ab67616d00001e02dbc47f8bae404ce15ffd055e" },
  { title: "Pink + White", artist: "Frank Ocean", id: "3xKsf9qdS1CyvXSMEid6g8", seconds: 185, cover: "ab67616d00001e02c5649add07ed3720be9d5526" },
  { title: "Ivy", artist: "Frank Ocean", id: "2ZWlPOoWh0626oTaHrnl2a", seconds: 249, cover: "ab67616d00001e02c5649add07ed3720be9d5526" },
  { title: "Chanel", artist: "Frank Ocean", id: "6Nle9hKrkL1wQpwNfEkxjh", seconds: 210, cover: "ab67616d00001e02a0b780c23fc3c19bd412b234" },
  { title: "Forrest Gump", artist: "Frank Ocean", id: "4YZbVct8l9MnAVIROnLQdx", seconds: 195, cover: "ab67616d00001e027aede4855f6d0d738012e2e5" },
  { title: "Moon River", artist: "Frank Ocean", id: "41cpvQ2GyGb2BRdIRSsTqK", seconds: 188, cover: "ab67616d00001e026566b46cd24c5f2d0561ee7a" },
  { title: "Novacane", artist: "Frank Ocean", id: "4osgfFTICMkcGbbigdsa53", seconds: 302, cover: "ab67616d00001e0259a428dc7ef8e0c12b0fe18a" },
  { title: "Sweet Life", artist: "Frank Ocean", id: "6MEDfjHxnVNcYmHe3mM6L2", seconds: 263, cover: "ab67616d00001e027aede4855f6d0d738012e2e5" },
  { title: "Thinkin Bout You", artist: "Frank Ocean", id: "7DfFc7a6Rwfi3YQMRbDMau", seconds: 201, cover: "ab67616d00001e027aede4855f6d0d738012e2e5" },
  { title: "Pink Matter", artist: "Frank Ocean, André 3000", id: "1fOkmYW3ZFkkjIdOZSf596", seconds: 269, cover: "ab67616d00001e027aede4855f6d0d738012e2e5" },
  { title: "Self Control", artist: "Frank Ocean", id: "5GUYJTQap5F3RDQiCOJhrS", seconds: 250, cover: "ab67616d00001e02c5649add07ed3720be9d5526" },
  { title: "worldstar money (interlude)", artist: "Joji", id: "435yU2MvEGfDdmbH0noWZ0", seconds: 126, cover: "ab67616d00001e023a927e16c14f2aeb7c004e19" },
  { title: "Fuck Love", artist: "XXXTENTACION, Trippie Redd", id: "7AQim7LbvFVZJE3O8TYgf2", seconds: 147, cover: "ab67616d00001e02203c89bd4391468eea4cc3f5" },
  { title: "Soft Skin", artist: "timmies", id: "3rfupJaqyid3F5Fq3WMZp7", seconds: 118, cover: "ab67616d00001e02607b3afe2c7c11f7ce30a358" },
  { title: "Tell Me Why I'm Waiting", artist: "timmies", id: "1FBuBhNZ8dmjUBWR58UOQv", seconds: 124, cover: "ab67616d00001e02607b3afe2c7c11f7ce30a358" },
  { title: "I Don't Trust Nobody", artist: "cucu, Shiloh", id: "4vxkeaDlicwTlHHKKNm12r", seconds: 72, cover: "ab67616d00001e0228cb1765df9403841d660be8" },
  { title: "Cut My Hair", artist: "Mounika., Cavetown", id: "3ygql6KR9wduUOiOMo1xCC", seconds: 127, cover: "ab67616d00001e02a18c2a3d6a2ce6358fd27345" },
  { title: "Solo for so Long", artist: "Shiloh Dynasty, LofiCentral, It's Philip Marlon", id: "2sdeZROoz7qPsKs2ivqbiv", seconds: 174, cover: "ab67616d00001e02faf8e603f1b25d7d102779f6" },
  { title: "im closing my eyes (feat. shiloh)", artist: "potsu", id: "3RO8tQsiLI0cJFcWGTUZKk", seconds: 118, cover: "ab67616d00001e02f82a5104fa2230bb8d2443d1" },
  { title: "You Are Loving", artist: "timmies", id: "0KTdKLiwmurQgFT7Y9mOM7", seconds: 101, cover: "ab67616d00001e02607b3afe2c7c11f7ce30a358" },
  { title: "Happy Moments", artist: "importmedia, Shiloh", id: "0cqmzMmRhGPsniTUqVdVuJ", seconds: 88, cover: "ab67616d00001e0210185447b484cdfadf5ba115" },
  { title: "Get You The Moon (feat. Snøw)", artist: "Kina, Snøw", id: "4ZLzoOkj0MPWrTLvooIuaa", seconds: 179, cover: "ab67616d00001e02121a9af58f3604f78dd68f6b" },
  { title: "let me prove it to you", artist: "Lazarus, Shiloh Dynasty", id: "2JtJJHrlUif0ZwGvxTAILq", seconds: 127, cover: "ab67616d00001e02cfa0aef07e895e16ae72a323" },
  { title: "I Fall in Love, I'm Sorry", artist: "Shiloh Dynasty, itssvd", id: "0VfU8MeRcQzbroiOmEAsoN", seconds: 86, cover: "ab67616d00001e02f110ff623e6350a056aa1d8f" },
  { title: "Waiting for You (Interlude)", artist: "prxz, Shiloh Dynasty", id: "49aDR55nhAEpJnS53Hmik2", seconds: 67, cover: "ab67616d00001e022b15c74668d85b91682d448a" },
  { title: "Find You", artist: "Tahoma", id: "6YbtOHm9f3vkpsbYMoCdAr", seconds: 177, cover: "ab67616d00001e02c2721c73a22506b16e5d26a0" },
  { title: "Can We Kiss Forever?", artist: "Kina, Adriana Proenza", id: "1Av69kr9JitqPWo7WJLS5q", seconds: 188, cover: "ab67616d00001e02d5a85644d9e45ac9791f00c7" },
  { title: "Say Goodbye", artist: "Monty Datta, Snøw", id: "3xNIVmBIe839tAsoGe3A4b", seconds: 150, cover: "ab67616d00001e02688b9aa47f5c328c7d192d26" },
  { title: "You Broke My Heart Again", artist: "Teqkoi, Aiko", id: "3jZDWsoxRHzzp3DYV8qeXE", seconds: 103, cover: "ab67616d00001e02cead661b84f308623190f7b4" },
  { title: "savior", artist: "Beowülf", id: "1vQaOx0V3jIeBepn5GPtTP", seconds: 111, cover: "ab67616d00001e0211f037aa5177446c6a508396" },
  { title: "Father Forgive Me", artist: "Shiloh Dynasty, Unclenathannn", id: "15lpqHrOIzQtIgPdx8ZEuM", seconds: 127, cover: "ab67616d00001e028cdfb1c37e6176e6d5ba730b" },
  { title: "Bad Idea", artist: "pxzvc, Shiloh Dynasty", id: "0fw4CFcELg9BlAeZIx4N1N", seconds: 114, cover: "ab67616d00001e02f8df83d30390d2d9f6746558" },
  { title: "I'll Keep You Safe", artist: "Sarah Meow, Shiloh", id: "4HrUDgx9kHWuIeNCwbPxey", seconds: 117, cover: "ab67616d00001e029003c50016525b4bc013e8e8" },
  { title: "Hal Yang Wajar Di Umuran Kita Sekarang", artist: "The Jansen", id: "1H8x4wjfyd9FMHiLfYXx2v", seconds: 304, cover: "ab67616d00001e0231680c68e5446c35734bc608" },
  { title: "Ini Abadi", artist: "Perunggu", id: "6v5RJuJ9yhvaXkMXMeMZBw", seconds: 232, cover: "ab67616d00001e022f6309d853e9a87b7ccb08a1" },
  { title: "Anomali", artist: "rumahsakit", id: "5ee10HJXnAC6G5gEQSoxFw", seconds: 284, cover: "ab67616d00001e02f246b9ae768f33300c3fa0fe" },
  { title: "Matimuda", artist: "Jenny", id: "0UKM770c4mMLJ2uXmlRKQ3", seconds: 302, cover: "ab67616d00001e022d88ef49cdf1c03f26a3eb52" },
  { title: "Sambutlah", artist: "The Jeblogs", id: "2HSEx8vqPIu6aMZB60OVTm", seconds: 301, cover: "ab67616d00001e02b2ac8e98b0fe410e0bd9fd52" },
  { title: "Kuning", artist: "Morfem", id: "1EGf7gwgzpnQBK78HTdRKz", seconds: 274, cover: "ab67616d00001e02162ca363bb0d3dabdc133368" },
  { title: "Rima Ini Mekar Dengan Amat Biru", artist: "Dongker, Kinder Bloomen", id: "0Hc8o9DJn6KeTZnNBGA8AW", seconds: 286, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Love Me", artist: "Lil Tecca", id: "7Aem1fAapTdGcHwAYyQYU4", seconds: 117, cover: "ab67616d00001e0256c62a9e33421f323884b746" },
  { title: "Ransom (with Juice WRLD) - Remix", artist: "Lil Tecca, Juice WRLD", id: "5DSfqrLkUHLZ9bW0SS3rVy", seconds: 171, cover: "ab67616d00001e022e404abb4f3c9ad7e6a306e7" },
  { title: "Legends", artist: "Juice WRLD", id: "1Knctxx9vGZxpZfF66BIEa", seconds: 192, cover: "ab67616d00001e02f9061a1abb0b9a27a78c9916" },
  { title: "The Box", artist: "Roddy Ricch", id: "0nbXyq5TXYPCO7pr3N8S4I", seconds: 197, cover: "ab67616d00001e02820b43679aab8d3b47001f9c" },
  { title: "Graduation (with Juice WRLD)", artist: "benny blanco, Juice WRLD", id: "6cjSh516BbrNUs213jDAGm", seconds: 176, cover: "ab67616d00001e029e714501730245ec76623000" },
  { title: "Ballin' (with Roddy Ricch)", artist: "Mustard, Roddy Ricch", id: "3QzAOrNlsabgbMwlZt7TAY", seconds: 180, cover: "ab67616d00001e0293b1e96fad758869d0974162" },
  { title: "Myron", artist: "Lil Uzi Vert", id: "56uXDJRCuoS7abX3SkzHKQ", seconds: 225, cover: "ab67616d00001e02128d95d09561d556c65bc08b" },
  { title: "Bean (Kobe) [feat. Chief Keef]", artist: "Lil Uzi Vert, Chief Keef", id: "0IpnZchq8ek2A6pGEP2Qb1", seconds: 239, cover: "ab67616d00001e02128d95d09561d556c65bc08b" },
  { title: "King's Dead (feat. Future)", artist: "Jay Rock, Future", id: "5Kt4HWdE1MWtc307PKdJ6C", seconds: 161, cover: "ab67616d00001e02c30d59775ce5ef3f59138f59" },
  { title: "P2", artist: "Lil Uzi Vert", id: "3kW4z2pIj5VY5fLjBrMRL5", seconds: 235, cover: "ab67616d00001e025267529d83ab73cf102fcbbd" },
  { title: "Mixed Personalities (feat. Kanye West)", artist: "YNW Melly, Kanye West", id: "6vWEAOUSxohKxhp0K1BsxL", seconds: 230, cover: "ab67616d00001e0218fe5f786c4a429f47b1b253" },
  { title: "Yessirskiii", artist: "Lil Uzi Vert, 21 Savage", id: "59JWp4PjZ9TRM8cmtaDYB1", seconds: 219, cover: "ab67616d00001e02128d95d09561d556c65bc08b" },
  { title: "Mama Cry", artist: "YNW Melly", id: "2fSW54bA6x2iWePU7rpCiP", seconds: 231, cover: "ab67616d00001e020f5397dc6aa91374897182e0" },
  { title: "Murder on My Mind", artist: "YNW Melly", id: "7eBqSVxrzQZtK2mmgRG6lC", seconds: 268, cover: "ab67616d00001e020f5397dc6aa91374897182e0" },
  { title: "Mind on My Murder", artist: "YNW Melly", id: "2xBfOUdiRafSWGqTj4yToU", seconds: 276, cover: "ab67616d00001e020f5397dc6aa91374897182e0" },
  { title: "Space Cadet (feat. Gunna)", artist: "Metro Boomin, Gunna", id: "1fewSx2d5KIZ04wsooEBOz", seconds: 203, cover: "ab67616d00001e022887f8c05b5a9f1cb105be29" },
  { title: "Let Me Know (I Wonder Why Freestyle)", artist: "Juice WRLD", id: "3wwo0bJvDSorOpNfzEkfXx", seconds: 215, cover: "ab67616d00001e02401ea2c7ac7ef87bd32c990f" },
  { title: "Sprinter", artist: "Dave, Central Cee", id: "2FDTHlrBguDzQkp7PVj16Q", seconds: 229, cover: "ab67616d00001e02e3a09a9ae3f1fa102c110e60" },
  { title: "Thiago Silva", artist: "Dave, AJ Tracey", id: "3DKCTIiJ97bS9TGiqcABjo", seconds: 202, cover: "ab67616d00001e02d62b2ae12715851c28bebaa4" },
];

const everySong = [...topSongs, ...others];
const pick = (...ids) => ids.map((id) => everySong.find((song) => song.id === id));

// Top picks are grouped by mood. A new group is its mood, a name and the track ids in order.
export const playlists = [
  {
    kind: "Top picks, jazz after midnight", name: "Last Table at the Bar",
    songs: pick(
      "7ghRqkDnIWqwbzyLACPKDN", // superstar
      "7nrIqsS9wMFPUnIZkHu1wU", // Say Hello
      "1Mz3vnFkucQVnzkhSnYIFC", // Here We Go Again
      "4O7hemfj937kkMouKLvIF4", // Plaza Avenue
      "4SrpTN0907m7OT60sYI9GS", // What Do You Feel About Me
      "1OubIZ0ARYCUq5kceYUQiO", // Congratulations
      "0QHcKxKqQ5032thSSpIN1k", // I Placed My Heart
      "1t0ZWTC7tBk8mQzBzSu1HH", // The Sun
      "5zHLswJplBXyPstFSSMIOH", // I Wish You Love
      "1pyfaPU3aw8JorXRJQf6cs", // It Could Happen To You
      "4VqjN6MoZ5MPuVkeQKHs3Y", // Forever Last
      "6VmfI8TnfhrFHqImmvubvZ", // Menghujam Jantungku
      "33jt3kYWjQzqn3xyYQ5ZEh", // Cheek To Cheek
      "6CeajvxcjyZ46cGbrKwq9n", // Souvenir d'Italie
      "3J2WUEn6oFN8eDPZov7w9I", // deep in it
      "2irIRSTaDxuSPRrXO6jYTG", // Bye Bye Blackbird
      "1tZktX14wgPad0hC6Csbbx", // Souvenir d'Italie
      "6cx5CvFhqN19efStehJqoW", // Valentine
    ),
  },
  {
    kind: "Top picks, bossa nova", name: "Barefoot in Ipanema",
    songs: pick(
      "3QxAadrRx8aSEVd6Qzr8KF", // Saudade Vem Correndo
      "2vTDA7mOYWtuduCylWfiFd", // Garota de Ipanema
      "0Wh99eifNTNqDFRtzWhCE2", // Corcovado
      "5je0CDv1Z1hT82Nek1Fjhl", // Só Danço Samba
      "15ouqiBsgL12olEwP3COsH", // Águas De Março
      "3QKJELWORZZ7rUZDWeMWSA", // Água de Beber
      "209ucYTS6vWEV5iydrHiOt", // Só Tinha De Ser Com Você
      "2hXBS8q9rGMovfG1S8FB4F", // Wave
      "0d7rAcuh3djewMUKGxyVG8", // Drinking Water
      "54nMyXP7zFHWc2nrThkZ6v", // Tin Tin Por Tin Tin
      "2tcfbkABIwzpepPyaFsYF4", // Desafinado
      "2yEpIibskkd64N9l5NsuJC", // Besame Mucho
      "3JbZ8W2aFTIEP6EidBlN38", // Wave
      "0TIcunekQoeUnXMEgvb6sk", // Insensatez
      "0PHGV9pWYv91WCeCXhdWye", // Triste
      "66g84pXojzw5JNoWJ4SGFr", // Triste
      "4qY2AhtXXuWST74MrShHTu", // Wave
      "4NxBcL5Po9ZNrtfbZ08SId", // Só Danço Samba
      "5nHimcXKoQiJtKytX9Gx21", // O Pato
      "5CzhAD9QczjC4IYwmlfDPH", // スウェイ・イット・フラ・ガール
      "6bGoOBQ8bAorlQ5LoEOdiG", // Vivo Sohando
      "2s9UFO4G23DGzo8kYBkZcT", // Doralice
      "1N9e1myOWV26evyObwnkoM", // Triste
      "6K9LWxm740uE2m94xspjm6", // Aquarela do Brasil
      "5GjCLHeNC77C0IbTkOU3tI", // O Grande Amor
      "0t7RB5ABfPzDB5vCh1oVX7", // Look To The Sky
      "5UaJ4zxtCIi5WZomhoZIeq", // Para Machuchar Meu Coracao
    ),
  },
  {
    kind: "Top picks, Lamp for rainy days", name: "Sharing an Umbrella",
    songs: pick(
      "1EA40FX9aBaKIXwIp83WzL", // 二十歳の恋
      "1GTC0DN9LGOdP0NdvoHyX7", // ゆめうつつ
      "6BGNjTZ8zp9MlsIydBa7A9", // For Lovers
      "3VPBPBZKxQu3bqeuzz8gRm", // Last Train At 25 O'clock
      "7JNRbAGTrJVjx88GvHBaUP", // From The Window
      "24kobKjeJdJPXnqaf5hB93", // 雨降る夜の向こう
      "2QmfEczZyFTRhXJ9F81EP2", // A Toshi no Aki
      "1vH0VkHWjdFkh0R2hhBh6n", // 密やかに
      "77zsHdb523rUQnOYUSG3qb", // Behind The Moon Shadow
      "5uoDcbqF4mNYjyhDqFRnOk", // The Last Dance
      "5nhvIcNFeFkNGwhDiOrfrM", // Kimiga Nakunara
      "0JTjuVPS4frbrnCfiEs4Ud", // Raindrop City
    ),
  },
  {
    kind: "Top picks, soft and slow", name: "Coffee Going Cold",
    songs: pick(
      "1lORkxEMmsCZqhoxcmk3A3", // Nothing
      "68rEYM1ZXIv0ozbxTTh8N1", // Mari Bercerita
      "11hEwcy9LMEvzAlOYAFhkK", // not a lot, just forever
      "204t5SErksNRHRhU52g5JF", // Oncle Jazz
      "2B5mptUTfxrq1JTEUd4kTH", // If I See You Tomorrow
      "2IVsRhKrx8hlQBOWy4qebo", // Mr. Loverman
      "3s9eWdn8IymCPvVLcKpjww", // The Moon Song
      "429NtPmr12aypzFH3FkN9l", // Coffee
      "3usbnvDFtOhY09cRNar8Zg", // FRIENDS
      "0EEdLlXY1kUB9E12nqhi8J", // Remember You
      "6Ijmj8Z0L31hCp5pLZnT5U", // Numb
      "51lPx6ZCSalL2kvSrDUyJc", // You're Gonna Live Forever in Me
      "75IQVo8hqI1iwVZyvkN2VT", // Show Me How
      "4PwWESSlTwzvw9B7bmtTLS", // anything
    ),
  },
  {
    kind: "Top picks, Sal Priadi", name: "Letters Never Sent",
    songs: pick(
      "1E7zLPDdqo0OvzVmGj5aoV", // Ada titik-titik di ujung doa
      "5POrnkQAprvkordH0kB25O", // Foto kita blur
      "26aNjbOgTVrFZEx7was69A", // Mencintaimu
      "3qhj6auEMIDhJv6oCHI9fJ", // Yasudah
      "2a6wNAPFnEHT1sHDZh5p3B", // Episode
      "0ttFueUDx5ZcxlV0jHiDxB", // Di mana alamatmu sekarang
      "3f3jS09mFLkbtLc1rWPZqL", // Biar jadi urusanku
      "3KUks16xYXUuhpp0rhEsSl", // Zuzuzaza
      "5WrVgPYXJlIHSf177rDpNL", // Hi, selamat pagiii
      "7tXOEbwuKiNUXC9AGXG1NY", // Misteri Minggu Pagi
      "1lOknqLTXzWQnYRZqOIUcX", // Irama Laot Teduh
      "56c3vqQGXqSSMB5ljTT23U", // Dalam Diam
      "5IgZ9Y4B9Dsi3VtIJSB75e", // Bulan Yang Baik
    ),
  },
  {
    kind: "Top picks, Kunto Aji", name: "Note to Self",
    songs: pick(
      "34IPiW2cwzwBfH0c5dC6CV", // Apa Kabar?
      "3MbmC4kenrfMxcgqYjdcI3", // Asimetris
      "5YRKBYBlphckCllFczLzAR", // Jernih
      "2qLERqFBztNjBKuZNMaqQK", // Rona Merah Langit
      "63aCGuThu6h8V8ms95zmCG", // Jangan Melamun Saat Hujan
      "6A5tlFsbty5iJkSqMFWNFs", // Pilu Membiru
      "7mjO4RbTZIb1SfE8G673Lm", // Rehat
      "30EfgGFU4xZjhGBPsPUT8d", // Konon Katanya
      "2XqpHPNlK9KbeIVqfSeLMO", // Saudade
      "6hp0V1cmFTTSvPcqFPUH1j", // Ekspektasi
      "5xiN2mFAv4NXxMu9JgBOEE", // Amatiran
      "2BYjHJxyEgy5Bu8wFgeSAg", // Terlalu Lama Sendiri
      "3fgdtD7nivCvPueM8UmvFg", // Mercusuar
    ),
  },
  {
    kind: "Top picks, R&B for the drive home", name: "The Long Way Home",
    songs: pick(
      "59acp1OhcvxwVBwQJBYKuX", // Loose
      "736PP5LTtREkDgktNmX3Gu", // Superpowers
      "7zFXmv6vqI4qOt4yGf3jYZ", // Get You
      "34xTFwjPQ1dC6uJmleno7x", // Godspeed
      "2kSb3wYSOV996xA2NSmpck", // Melting
      "3xKsf9qdS1CyvXSMEid6g8", // Pink + White
      "2ZWlPOoWh0626oTaHrnl2a", // Ivy
      "6Nle9hKrkL1wQpwNfEkxjh", // Chanel
      "4YZbVct8l9MnAVIROnLQdx", // Forrest Gump
      "41cpvQ2GyGb2BRdIRSsTqK", // Moon River
      "4osgfFTICMkcGbbigdsa53", // Novacane
      "6MEDfjHxnVNcYmHe3mM6L2", // Sweet Life
      "7DfFc7a6Rwfi3YQMRbDMau", // Thinkin Bout You
      "1fOkmYW3ZFkkjIdOZSf596", // Pink Matter
      "5GUYJTQap5F3RDQiCOJhrS", // Self Control
      "5hVghJ4KaYES3BFUATCYn0", // EARFQUAKE
    ),
  },
  {
    kind: "Top picks, sad lo-fi", name: "Left on Read",
    songs: pick(
      "435yU2MvEGfDdmbH0noWZ0", // worldstar money
      "7AQim7LbvFVZJE3O8TYgf2", // Fuck Love
      "3rfupJaqyid3F5Fq3WMZp7", // Soft Skin
      "1FBuBhNZ8dmjUBWR58UOQv", // Tell Me Why I'm Waiting
      "4vxkeaDlicwTlHHKKNm12r", // I Don't Trust Nobody
      "3ygql6KR9wduUOiOMo1xCC", // Cut My Hair
      "2sdeZROoz7qPsKs2ivqbiv", // Solo for so Long
      "3RO8tQsiLI0cJFcWGTUZKk", // im closing my eyes
      "2zhPy8zbBf53XgTtkEbnbO", // Oblivion
      "0KTdKLiwmurQgFT7Y9mOM7", // You Are Loving
      "0cqmzMmRhGPsniTUqVdVuJ", // Happy Moments
      "4ZLzoOkj0MPWrTLvooIuaa", // Get You The Moon
      "2JtJJHrlUif0ZwGvxTAILq", // let me prove it to you
      "0VfU8MeRcQzbroiOmEAsoN", // I Fall in Love, I'm Sorry
      "49aDR55nhAEpJnS53Hmik2", // Waiting for You
      "6YbtOHm9f3vkpsbYMoCdAr", // Find You
      "1Av69kr9JitqPWo7WJLS5q", // Can We Kiss Forever?
      "3xNIVmBIe839tAsoGe3A4b", // Say Goodbye
      "3jZDWsoxRHzzp3DYV8qeXE", // You Broke My Heart Again
      "1vQaOx0V3jIeBepn5GPtTP", // savior
      "15lpqHrOIzQtIgPdx8ZEuM", // Father Forgive Me
      "0fw4CFcELg9BlAeZIx4N1N", // Bad Idea
      "4HrUDgx9kHWuIeNCwbPxey", // I'll Keep You Safe
    ),
  },
  {
    kind: "Top picks, Indonesian indie", name: "Ears Still Ringing",
    songs: pick(
      "1H8x4wjfyd9FMHiLfYXx2v", // Hal Yang Wajar Di Umuran Kita Sekarang
      "6v5RJuJ9yhvaXkMXMeMZBw", // Ini Abadi
      "5ee10HJXnAC6G5gEQSoxFw", // Anomali
      "0UKM770c4mMLJ2uXmlRKQ3", // Matimuda
      "2HSEx8vqPIu6aMZB60OVTm", // Sambutlah
      "1EGf7gwgzpnQBK78HTdRKz", // Kuning
      "43l4FU53DGRBFfnRDlVu2d", // Dua Bilah Mata Pedang
      "52v1IcYW8l17Q72wWMeklf", // Rayakan Pemenang
      "0iCQz2q6mRneZV8zcnrvZm", // Nirrrlaba
      "1uRvTVCs8SOT3x20MPzgWV", // berkelana dalam ruang dan mimpi
      "5431aNwjj7msmgVrCwgEcq", // Mungkin Takut Perubahan
      "2bEuh25NMtUEQGu6VqohPu", // Timur
      "6hq8w9e1cj0nxe0YwW3IVJ", // Kuning
    ),
  },
  {
    kind: "Top picks, punk", name: "Lost a Shoe in the Pit",
    songs: pick(
      "2I1p3z0rQEIrLP1LsRGybQ", // Balada Gehel
      "7zmJB0FuFohHJki2EONggj", // Sepenggal Sadar
      "12SY7no4flkWWPBjhHAVQQ", // Natrium Benzoat
      "0TblrOwGd4j8YK0cdTRo5v", // Bertaruh Pada Api
      "0pvgyc1Q2hrEaCDlnwlmVV", // Merusak Kesenangan
      "4z8VogikJGEwY3MSMAwBJg", // Luka di Pelupuk Mata
      "2DTkZYBzotNxFM3WzVhJ1k", // Kau Si Lagu Sedih
      "7zXKu9kIMUNetEk7YI2rSg", // Celaka Kau, Sampah!
      "5g6PU8X2fHhfvo0LPsfAhD", // Terlalu Bodoh Untuk Bandung
      "4e15EYSGmknMOnXQrrRQ4Q", // Sedih Memandang Mimpi
      "1IOuCTINLk3eFcqdN7DWN2", // Tuan, Kau Pikir Kami Apa?
      "6QDEceSDMLVJYW9ZcAeSep", // Bicaralah Padaku
      "3V0yduUwPTwpNTDskCSPh2", // Roda Gila
      "0Hc8o9DJn6KeTZnNBGA8AW", // Rima Ini Mekar Dengan Amat Biru
    ),
  },
  {
    kind: "Top picks, loud rap", name: "Blown Out Speakers",
    songs: pick(
      "7e8SO7RvvGBLRuzlnUml5N", // Lit
      "2xLMifQCjDGFmkHkpNLD9h", // SICKO MODE
      "7Aem1fAapTdGcHwAYyQYU4", // Love Me
      "5DSfqrLkUHLZ9bW0SS3rVy", // Ransom
      "1Knctxx9vGZxpZfF66BIEa", // Legends
      "0nbXyq5TXYPCO7pr3N8S4I", // The Box
      "1iSqfoUFnQwV0QW1EfUit8", // Suicidal
      "6cjSh516BbrNUs213jDAGm", // Graduation
      "3QzAOrNlsabgbMwlZt7TAY", // Ballin'
      "56uXDJRCuoS7abX3SkzHKQ", // Myron
      "0IpnZchq8ek2A6pGEP2Qb1", // Bean
      "5Kt4HWdE1MWtc307PKdJ6C", // King's Dead
      "3kW4z2pIj5VY5fLjBrMRL5", // P2
      "07KXEDMj78x68D884wgVEm", // High Fashion
      "6vWEAOUSxohKxhp0K1BsxL", // Mixed Personalities
      "59JWp4PjZ9TRM8cmtaDYB1", // Yessirskiii
      "0Fpen1PTuEnCmOJtUU9Iud", // New Patek
      "2fSW54bA6x2iWePU7rpCiP", // Mama Cry
      "7eBqSVxrzQZtK2mmgRG6lC", // Murder on My Mind
      "2xBfOUdiRafSWGqTj4yToU", // Mind on My Murder
      "7d19457woBxmPRCq255YqM", // The Race
      "1fewSx2d5KIZ04wsooEBOz", // Space Cadet
      "3wwo0bJvDSorOpNfzEkfXx", // Let Me Know
      "2FDTHlrBguDzQkp7PVj16Q", // Sprinter
      "3DKCTIiJ97bS9TGiqcABjo", // Thiago Silva
    ),
  },
  { kind: "Playlist", name: "My top songs of all time", songs: topSongs },
];
