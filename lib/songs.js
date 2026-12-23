// My top picks. id is the track on Spotify, cover its picture there.
const songs = [
  { title: "superstar", artist: "Ardhito Pramono", id: "7ghRqkDnIWqwbzyLACPKDN", seconds: 138, cover: "ab67616d00001e02ce2225084d3f198ae561dff4" },
  { title: "Say Hello (Live at Jakarta International Java Jazz Festival 2020)", artist: "Ardhito Pramono", id: "7nrIqsS9wMFPUnIZkHu1wU", seconds: 305, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "Here We Go Again (Live at Jakarta International Java Jazz Festival 2020) (feat. Ron King Big Band)", artist: "Ardhito Pramono, Ron King Big Band", id: "1Mz3vnFkucQVnzkhSnYIFC", seconds: 259, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "Plaza Avenue (Live at Jakarta International Java Jazz Festival 2020) (feat. Ron King Big Band)", artist: "Ardhito Pramono, Ron King Big Band", id: "4O7hemfj937kkMouKLvIF4", seconds: 289, cover: "ab67616d00001e022bc922041ea24e9c97b02a17" },
  { title: "What Do You Feel About Me", artist: "Ardhito Pramono", id: "4SrpTN0907m7OT60sYI9GS", seconds: 210, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "Congratulations (feat. Bilal)", artist: "Mac Miller, Bilal", id: "1OubIZ0ARYCUq5kceYUQiO", seconds: 256, cover: "ab67616d00001e022e92f776279eaf45d14a33fd" },
  { title: "I Placed My Heart", artist: "Ardhito Pramono", id: "0QHcKxKqQ5032thSSpIN1k", seconds: 187, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "The Sun", artist: "Ardhito Pramono", id: "1t0ZWTC7tBk8mQzBzSu1HH", seconds: 222, cover: "ab67616d00001e027554d9eb35197878031cba4a" },
  { title: "I Wish You Love", artist: "Laufey", id: "5zHLswJplBXyPstFSSMIOH", seconds: 155, cover: "ab67616d00001e02afe473a4a47a4e69ab174069" },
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
  { title: "Águas De Março", artist: "Elis Regina, Antônio Carlos Jobim", id: "15ouqiBsgL12olEwP3COsH", seconds: 214, cover: "ab67616d00001e02292018d60c3e04f17656657a" },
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
  { title: "二十歳の恋", artist: "Lamp", id: "1EA40FX9aBaKIXwIp83WzL", seconds: 193, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "ゆめうつつ", artist: "Lamp", id: "1GTC0DN9LGOdP0NdvoHyX7", seconds: 316, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "For Lovers", artist: "Lamp", id: "6BGNjTZ8zp9MlsIydBa7A9", seconds: 75, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "Last Train At 25 O'clock", artist: "Lamp", id: "3VPBPBZKxQu3bqeuzz8gRm", seconds: 264, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "From The Window", artist: "Lamp", id: "7JNRbAGTrJVjx88GvHBaUP", seconds: 218, cover: "ab67616d00001e0293f8255e8ef96dab71690965" },
  { title: "雨降る夜の向こう", artist: "Lamp", id: "24kobKjeJdJPXnqaf5hB93", seconds: 312, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "A Toshi no Aki", artist: "Lamp", id: "2QmfEczZyFTRhXJ9F81EP2", seconds: 248, cover: "ab67616d00001e023f7f5ac547d2b4991df123b8" },
  { title: "密やかに", artist: "Lamp", id: "1vH0VkHWjdFkh0R2hhBh6n", seconds: 174, cover: "ab67616d00001e02bbc2ac628f52cd6127e20bfa" },
  { title: "Behind The Moon Shadow", artist: "Lamp", id: "77zsHdb523rUQnOYUSG3qb", seconds: 310, cover: "ab67616d00001e0258ebd661a51fcf2968db3ea1" },
  { title: "The Last Dance", artist: "Lamp", id: "5uoDcbqF4mNYjyhDqFRnOk", seconds: 215, cover: "ab67616d00001e025d14ae6758a4b9c0342128bb" },
  { title: "Kimiga Nakunara", artist: "Lamp", id: "5nhvIcNFeFkNGwhDiOrfrM", seconds: 297, cover: "ab67616d00001e021dfb1b0660891d558b81e7e5" },
  { title: "Raindrop City", artist: "Lamp", id: "0JTjuVPS4frbrnCfiEs4Ud", seconds: 262, cover: "ab67616d00001e0293f8255e8ef96dab71690965" },
  { title: "Nothing", artist: "Bruno Major", id: "1lORkxEMmsCZqhoxcmk3A3", seconds: 163, cover: "ab67616d00001e02e321a69d7454d9365c667187" },
  { title: "Mari Bercerita", artist: "Payung Teduh, Ichamalia", id: "68rEYM1ZXIv0ozbxTTh8N1", seconds: 302, cover: "ab67616d00001e0253037b98177c143a06466ec5" },
  { title: "not a lot, just forever", artist: "Adrianne Lenker", id: "11hEwcy9LMEvzAlOYAFhkK", seconds: 250, cover: "ab67616d00001e028ebe185fc4824bc6e568b511" },
  { title: "Oncle Jazz", artist: "Men I Trust", id: "204t5SErksNRHRhU52g5JF", seconds: 58, cover: "ab67616d00001e02080a103172ab636cd50df7f0" },
  { title: "If I See You Tomorrow", artist: "Vira Talisa", id: "2B5mptUTfxrq1JTEUd4kTH", seconds: 158, cover: "ab67616d00001e02a66aa496036bab25b09c6d6c" },
  { title: "Mr. Loverman", artist: "Ricky Montgomery", id: "2IVsRhKrx8hlQBOWy4qebo", seconds: 217, cover: "ab67616d00001e025d0b970342518ac22be8e844" },
  { title: "The Moon Song", artist: "beabadoobee, Oscar Lang", id: "3s9eWdn8IymCPvVLcKpjww", seconds: 141, cover: "ab67616d00001e02f12c7a6a377a99c42a37db65" },
  { title: "Coffee", artist: "beabadoobee", id: "429NtPmr12aypzFH3FkN9l", seconds: 127, cover: "ab67616d00001e02ad2c1e1bcbc8d7415636691b" },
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
  { title: "Mercusuar", artist: "Kunto Aji", id: "3fgdtD7nivCvPueM8UmvFg", seconds: 236, cover: "ab67616d00001e02eca8a5aae4cb16e5d99937c9" },
  { title: "Loose", artist: "Daniel Caesar", id: "59acp1OhcvxwVBwQJBYKuX", seconds: 186, cover: "ab67616d00001e023138f891f3075c9c5d944037" },
  { title: "Superpowers", artist: "Daniel Caesar", id: "736PP5LTtREkDgktNmX3Gu", seconds: 175, cover: "ab67616d00001e027c68face1dc58127f3a7b1cc" },
  { title: "Get You (feat. Kali Uchis)", artist: "Daniel Caesar, Kali Uchis", id: "7zFXmv6vqI4qOt4yGf3jYZ", seconds: 278, cover: "ab67616d00001e023138f891f3075c9c5d944037" },
  { title: "Godspeed", artist: "Frank Ocean", id: "34xTFwjPQ1dC6uJmleno7x", seconds: 178, cover: "ab67616d00001e02c5649add07ed3720be9d5526" },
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
  { title: "EARFQUAKE", artist: "Tyler, The Creator", id: "5hVghJ4KaYES3BFUATCYn0", seconds: 190, cover: "ab67616d00001e0230a635de2bb0caa4e26f6abb" },
  { title: "Hal Yang Wajar Di Umuran Kita Sekarang", artist: "The Jansen", id: "1H8x4wjfyd9FMHiLfYXx2v", seconds: 304, cover: "ab67616d00001e0231680c68e5446c35734bc608" },
  { title: "Ini Abadi", artist: "Perunggu", id: "6v5RJuJ9yhvaXkMXMeMZBw", seconds: 232, cover: "ab67616d00001e022f6309d853e9a87b7ccb08a1" },
  { title: "Anomali", artist: "rumahsakit", id: "5ee10HJXnAC6G5gEQSoxFw", seconds: 284, cover: "ab67616d00001e02f246b9ae768f33300c3fa0fe" },
  { title: "Matimuda", artist: "Jenny", id: "0UKM770c4mMLJ2uXmlRKQ3", seconds: 302, cover: "ab67616d00001e022d88ef49cdf1c03f26a3eb52" },
  { title: "Sambutlah", artist: "The Jeblogs", id: "2HSEx8vqPIu6aMZB60OVTm", seconds: 301, cover: "ab67616d00001e02b2ac8e98b0fe410e0bd9fd52" },
  { title: "Kuning", artist: "Morfem", id: "1EGf7gwgzpnQBK78HTdRKz", seconds: 274, cover: "ab67616d00001e02162ca363bb0d3dabdc133368" },
  { title: "Dua Bilah Mata Pedang", artist: "The Jansen", id: "43l4FU53DGRBFfnRDlVu2d", seconds: 244, cover: "ab67616d00001e02389c9f88aa670b2336ef8381" },
  { title: "Rayakan Pemenang", artist: "Morfem", id: "52v1IcYW8l17Q72wWMeklf", seconds: 248, cover: "ab67616d00001e02b6a736c753e4de1be8cb4649" },
  { title: "Nirrrlaba", artist: "Lomba Sihir", id: "0iCQz2q6mRneZV8zcnrvZm", seconds: 221, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "berkelana dalam ruang dan mimpi", artist: "The Jansen", id: "1uRvTVCs8SOT3x20MPzgWV", seconds: 157, cover: "ab67616d00001e0244a8fa72c59e1ac2bda2c8ed" },
  { title: "Mungkin Takut Perubahan", artist: "Lomba Sihir", id: "5431aNwjj7msmgVrCwgEcq", seconds: 189, cover: "ab67616d00001e02e7ade99f8d4323ff427e654f" },
  { title: "Timur", artist: "The Adams", id: "2bEuh25NMtUEQGu6VqohPu", seconds: 299, cover: "ab67616d00001e02848d417028ad1eb2f8ff9c26" },
  { title: "Kuning", artist: "rumahsakit", id: "6hq8w9e1cj0nxe0YwW3IVJ", seconds: 278, cover: "ab67616d00001e02f246b9ae768f33300c3fa0fe" },
  { title: "Balada Gehel", artist: "Dongker", id: "2I1p3z0rQEIrLP1LsRGybQ", seconds: 63, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Sepenggal Sadar", artist: "Dongker", id: "7zmJB0FuFohHJki2EONggj", seconds: 219, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Natrium Benzoat", artist: "Dongker", id: "12SY7no4flkWWPBjhHAVQQ", seconds: 136, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Bertaruh Pada Api", artist: "Dongker", id: "0TblrOwGd4j8YK0cdTRo5v", seconds: 271, cover: "ab67616d00001e026a6202ccd9261f200e5469a5" },
  { title: "Merusak Kesenangan", artist: "Dongker", id: "0pvgyc1Q2hrEaCDlnwlmVV", seconds: 105, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Luka di Pelupuk Mata", artist: "Dongker, Binar", id: "4z8VogikJGEwY3MSMAwBJg", seconds: 292, cover: "ab67616d00001e021a61aa892da7ecbfaceddee0" },
  { title: "Kau Si Lagu Sedih", artist: "Dongker, Made Dharma, Raka Soetrisno", id: "2DTkZYBzotNxFM3WzVhJ1k", seconds: 253, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Celaka Kau, Sampah!", artist: "Dongker", id: "7zXKu9kIMUNetEk7YI2rSg", seconds: 52, cover: "ab67616d00001e02b08718381aba4cc39311ae21" },
  { title: "Terlalu Bodoh Untuk Bandung", artist: "Dongker", id: "5g6PU8X2fHhfvo0LPsfAhD", seconds: 89, cover: "ab67616d00001e02a391b512aafcfd6d7611cefa" },
  { title: "Sedih Memandang Mimpi", artist: "Dongker", id: "4e15EYSGmknMOnXQrrRQ4Q", seconds: 315, cover: "ab67616d00001e023e7361f538b63cf3ebd8811a" },
  { title: "Tuan, Kau Pikir Kami Apa?", artist: "Dongker", id: "1IOuCTINLk3eFcqdN7DWN2", seconds: 173, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
  { title: "Bicaralah Padaku", artist: "Dongker", id: "6QDEceSDMLVJYW9ZcAeSep", seconds: 92, cover: "ab67616d00001e02a391b512aafcfd6d7611cefa" },
  { title: "Roda Gila", artist: "Kelompok Penerbang Roket", id: "3V0yduUwPTwpNTDskCSPh2", seconds: 211, cover: "ab67616d00001e021e1788ab4d6f76c054377297" },
  { title: "Rima Ini Mekar Dengan Amat Biru", artist: "Dongker, Kinder Bloomen", id: "0Hc8o9DJn6KeTZnNBGA8AW", seconds: 286, cover: "ab67616d00001e02d9ff27be0b6fe03830dac616" },
];

const pick = (...ids) => ids.map((id) => songs.find((song) => song.id === id));

// Grouped by mood. A new group is its mood, a name and the track ids in order.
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
];
