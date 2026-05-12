{
  "info": {
    "_postman_id": "98192a12-a4e4-4f5e-af0b-2c3fff490098",
    "name": "New Collection",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    "_exporter_id": "53147379",
    "_collection_link": "https://go.postman.co/collection/53147379-98192a12-a4e4-4f5e-af0b-2c3fff490098?source=collection_link"
  },
  "item": [
    {
      "name": "http://localhost:3000/api/movies",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/api/movies",
          "protocol": "http",
          "host": [
            "localhost"
          ],
          "port": "3000",
          "path": [
            "api",
            "movies"
          ]
        }
      },
      "response": []
    },
    {
      "name": "http://localhost:3000/api/movies/3",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/api/movies/",
          "protocol": "http",
          "host": [
            "localhost"
          ],
          "port": "3000",
          "path": [
            "api",
            "movies",
            ""
          ]
        }
      },
      "response": []
    },
    {
      "name": "http://localhost:3000/api/movies",
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\r\n    \"judul\": \"Tiba-tiba Setan\",\r\n    \"tahun_rilis\": 2026,\r\n    \"sutradara\": \"Isel\",\r\n    \"sinopsis\": \"Emang iya\",\r\n    \"rating\": 7.5,\r\n    \"bahasa\": \"Indonesia\",\r\n    \"cover\": \"https://images.search.yahoo.com/search/images;_ylt=Awrx_1Gtb.9pvmMEiL.JzbkF;_ylu=Y29sbwNzZzMEcG9zAzEEdnRpZAMEc2VjA3Ny?fr=mcafee&p=cover+tiba+tiba+setan&imgurl=https%3A%2F%2Fcdn.moviefone.com%2Fimage-assets%2F1525059%2Fv8Wtbkq6YofqZXOsiLwFbBsTCJQ.jpg%3Fd%3D360x540%26q%3D60\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "http://localhost:3000/api/movies",
          "protocol": "http",
          "host": [
            "localhost"
          ],
          "port": "3000",
          "path": [
            "api",
            "movies"
          ]
        }
      },
      "response": []
    }
  ]
}