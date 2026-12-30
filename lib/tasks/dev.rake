namespace :dev do
  # Columns renamed since the dump was created
  renamed_columns = { 'load' => 'hours', 'first_class_number' => 'first_class_slot' }

  desc 'Seeds the database with 2020.1 data'
  task seed: :environment do
    records = JSON.parse(File.read(Rails.root.join('db', 'dump.json')))

    records.each do |model, objects|
      model_class = model.classify.constantize

      print "Started importing #{model}...   "
      # Skips validations because some old disciplines don't have a curriculum
      model_class.insert_all!(objects.map { |object| object.transform_keys(renamed_columns) })
      puts 'OK!'
    end
  end
end
