'use strict';

const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const path = require('path');

module.exports = {

  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',

  entry: {
    app: './assets/src/js/app.js'
  },

  output: {
    path: path.resolve(__dirname, 'assets/dist'),
    filename: '[name].min.js',
    clean: true,
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].min.css'
    }),
  ],

  module: {
    rules: [
      {
        test: /\.js$/, // Match files
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [ '@babel/preset-env' ]
          }
        }
      },
      {
        test: /\.scss$/, // Match files
        exclude: /node_modules/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
          'sass-loader'
        ]
      },
      {
        test: /\.sass$/i, // Match files
        exclude: /node_modules/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          {
            loader: 'sass-loader',
            options: {
              sassOptions: { indentedSyntax: true }
            }
          }
        ]
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,  // Match files
        exclude: /node_modules/,
        type: 'asset/resource',
        generator: {
          filename: 'img/[name]_[hash][ext][query]'
        }
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i, // Match files
        exclude: /node_modules/,
        type: 'asset/resource',
        generator: {
          filename: 'fonts/[name]_[hash][ext][query]'
        }
      }
    ]
  },

  stats: {
    colors: true,
    children: false,
  },

  externals: {
    jquery: 'jQuery'
  },

  devtool: 'cheap-source-map'

};
